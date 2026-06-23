import "./App.css"
import { useState ,useEffect} from 'react';
async function fetchjobs({settotalpage,page}:any){
  const idsj=await fetch(" https://hacker-news.firebaseio.com/v0/jobstories.json",{method:"GET"});
  const ids=await idsj.json()
  console.log(ids.length)
  settotalpage(ids.length)
  const i=ids.slice(0,page*6)
  // @ts-ignore
  const j=i.map(async (id)=>{
      const jobsj=await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`,{method:"GET"});
      const job=await jobsj.json();
       return job;
  })
  return Promise.all(j);
}
function Jobdescom({by,title,time,url}:any){
 return <div className="jobborder">
    <h3><a href={url}>{title}</a></h3>
    <div><span>{by}</span> . <span>{new Date(time*1000).toLocaleString()}</span></div>
 </div>
}
export default function App() {
  const [jobs, setjobs] = useState([]);
  const [loading,setloading]=useState(true)
  const [totalpage,settotalpage]=useState(100)
  console.log(totalpage);
  const [page,setpage]=useState(1);
  useEffect(()=>{
    // @ts-ignore
    fetchjobs({settotalpage,page}).then((d)=>{setjobs([...d])
    setloading(false)});
  },[page])
  console.log(jobs)
  return <div>
    <div className="ok">AYUSH NEWS JOBS BOARD</div>
    <div className="whole">{
    loading?<div>loading data...</div>:jobs.map((j)=>{
      // @ts-ignore
     return <Jobdescom key={j.id} time={j.time} title={j.title} url={j.url||'#'} by={j.by}/>
    })
  }</div>
  {totalpage>jobs.length?<button onClick={()=>{setpage(page+1)}}>load more</button>:null}
  </div>
}
