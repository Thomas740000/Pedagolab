import { createClient } from '@supabase/supabase-js'

export const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
export const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined
export const db = url && key ? createClient(url, key) : null

export const categories = ['Simulateur', 'Quiz', 'Application', 'Vidéo', 'Document', 'Méthode', 'Astuce pédagogique'] as const
export const statuses = ['À découvrir', 'À tester', 'Testé', 'Recommandé', 'Non retenu'] as const
export const criteria = ['Intérêt pédagogique', 'Facilité d’utilisation', 'Qualité du contenu', 'Interactivité', 'Pertinence pour l’enseignement'] as const
export type Category = typeof categories[number]
export type Status = typeof statuses[number]
export type Criterion = typeof criteria[number]
export type Profile = { user_id: string; display_name: string }
export type Resource = { id:string; title:string; description:string|null; link:string|null; category:Category; author_id:string; created_at:string; updated_at:string }
export type Evaluation = { resource_id:string; user_id:string; global_rating:number; teaching_interest:number|null; ease_of_use:number|null; content_quality:number|null; interactivity:number|null; teaching_relevance:number|null; comment:string|null; classroom_use:string|null; teaching_goals:string|null; strengths:string|null; limitations:string|null; student_reactions:string|null; tips:string|null; personal_recommendation:string|null; updated_at:string }
export type UserState = { resource_id:string; user_id:string; status:Status; favorite:boolean }
export type Snapshot = { profiles:Profile[]; resources:Resource[]; evaluations:Evaluation[]; states:UserState[] }
export const emptySnapshot = ():Snapshot => ({profiles:[],resources:[],evaluations:[],states:[]})

async function allRows<T>(table:string, sortBy:string='created_at'):Promise<T[]> {
  if (!db) throw new Error('Configuration Supabase manquante.')
  const result:T[] = []
  for (let from=0;;from+=500) {
    const {data,error} = await db.from(table).select('*').order(sortBy, {ascending:false}).range(from,from+499)
    if (error) throw error
    result.push(...(data as T[]))
    if (!data || data.length<500) break
  }
  return result
}
async function allStates():Promise<UserState[]> {
  if (!db) throw new Error('Configuration Supabase manquante.')
  const result:UserState[]=[]
  for(let from=0;;from+=500) {
    const {data,error}=await db.from('resource_states').select('*').order('resource_id', {ascending:true}).order('user_id',{ascending:true}).range(from,from+499)
    if(error) throw error
    result.push(...(data as UserState[]))
    if(!data || data.length<500) break
  }
  return result
}
export async function loadSnapshot():Promise<Snapshot> {
  if (!db) throw new Error('Configuration Supabase manquante.')
  const [p,r,e,s] = await Promise.all([
    db.from('members').select('user_id,display_name'),
    allRows<Resource>('resources'),allRows<Evaluation>('evaluations','updated_at'),allStates()
  ])
  if(p.error) throw p.error
  return {profiles:(p.data||[]) as Profile[],resources:r,evaluations:e,states:s}
}

export function mean(values:number[]):number|null {return values.length ? values.reduce((a,b)=>a+b,0)/values.length : null}
export function resourceRating(id:string, evaluations:Evaluation[]) {return mean(evaluations.filter(e=>e.resource_id===id).map(e=>e.global_rating))}
export function detailedRating(e:Evaluation) {return mean([e.teaching_interest,e.ease_of_use,e.content_quality,e.interactivity,e.teaching_relevance].filter((x):x is number=>x!==null))}
export function myState(id:string, userId:string, states:UserState[]):UserState|undefined {return states.find(s=>s.resource_id===id && s.user_id===userId)}
export function statusOf(id:string,userId:string,states:UserState[]):Status {return myState(id,userId,states)?.status || 'À découvrir'}
export function displayDate(value:string) {return new Intl.DateTimeFormat('fr-CH',{day:'numeric',month:'short',year:'numeric'}).format(new Date(value))}
