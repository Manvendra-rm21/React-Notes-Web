import { useState } from "react";


const App = () => {


  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')
  const [task, settask] = useState([])


  const SubmitHandler = (e) => {
    e.preventDefault();
   
    const copyTask = [...task];
    
    copyTask.push({title,details})
    
    settask(copyTask)
  
    

    settitle('')

    setdetails('')
  };

  const deleteNote = (idx) =>{
      
    const copyTask = [...task]
    
    copyTask.splice(idx,1)
    settask(copyTask)
      
  }

  return (
    <div className="h-screen lg:flex  bg-black text-white">
      
      <form
        onSubmit={(e) => {
          SubmitHandler(e);
        }}
        className="flex items-start lg:w-1/2 flex-col   p-10   gap-4 "
      >
        <h1 className="text-3xl font-bold">Add Notes</h1>

        {/* First Input for Heading */}
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 w-full font-medium   py-2 border-2 outline-none"
          value={title}
          onChange={(e) => {
            settitle(e.target.value)
          }}
        />

        {/* Detailed Input  */}
        <textarea
          type="text"
          placeholder="Write Details here"
          className="px-5 w-full  h-32 font-medium py-2 border-2 outline-none"
          value={details}
          onChange={(e) => {
            setdetails(e.target.value)
          }}
        />

        <button className="bg-white w-full font-medium active:scale-95 text-black px-5 py-2 rounded">
          Add Notes
        </button>

        {/* <img
          className="h-52 rotate-y-180"
          src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small_2x/a-black-and-white-drawing-of-a-man-writing-png.png"
          alt=""
        /> */}
      </form>
      <div className=" lg:w-1/2 gap-5 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>


        <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto ">
          {task.map(function(elem,idx){

            return <div id="note" key={idx} className="overflow-auto flex justify-between flex-col items-start  relative h-52 w-46 bg-cover rounded-2xl text-black pt-9 pb-5 px-4
            bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div>
                <h3 className="leading-tight text-lg font-bold">{elem.title}</h3>
                <p className="mt-2 leading-tight text-xs font-semibold text-gray-600">{elem.details}</p>
              </div>
              <button  onClick={() => {
                deleteNote(idx)
              }} className="w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white">Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
