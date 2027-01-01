import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
export function localDB(path){
const db=new DatabaseSync(path)
db.exec(readFileSync('local.sql','utf8'))
const env={DB:{batch(ops){db.exec('BEGIN');try{let result=ops.map(op=>op.run());db.exec('COMMIT');return result}catch(e){db.exec('ROLLBACK');throw e}},prepare(q){
 let st=db.prepare(q),values=[]
 return {bind(...args){values=args;return this},first(){return st.get(...values)},all(){return {results:st.all(...values)}},run(){return {meta:st.run(...values)}}}
}}}
return {db,env}
}
