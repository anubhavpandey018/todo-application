import { useEffect, useState } from 'react'
// import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md"
import { v4 as uuidv4 } from "uuid";


function App() {

  const [todo, setTodo] = useState("")
  const [showFinished, setshowFinished] = useState(false);
  // const [todos, setTodos] = useState([])
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos])

  const handleEdit = (e) => {
    const idx = e.target.name;
    let newTodos = [...todos];

    setTodo(newTodos[idx].todo);
    newTodos.splice(idx, 1);
    setTodos(newTodos);
  }

  const handleDelete = (e, index) => {
    const idx = e.target.name;
    let newTodos = [...todos];

    newTodos.splice(idx, 1);
    setTodos(newTodos)
    // console.log(newTodos);
  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const toggleFinished = () => {
    setshowFinished(!showFinished);
  }

  const handleCheckbox = (e) => {
    const idx = e.target.name;
    let newTodos = [...todos];
    newTodos[idx].isCompleted = !newTodos[idx].isCompleted;
    setTodos(newTodos);

  }


  return (
    <>
      {/* <Navbar /> */}
      <div className="container mx-auto rounded-xl p-5 mt-5 bg-violet-100 min-h-[80vh] w-1/2">

        <h1 className='text-2xl font-bold font-serif text-center pb-5'>iTask - Manage your todos at one place</h1>

        <h2 className='text-lg font-bold mb-1'>Add a Todo</h2>
        <div className="addTodo flex flex-col gap-2  ">
          <input onChange={handleChange} value={todo} className='bg-amber-50 border-2 rounded-3xl w-full p-2' type="text" />
          <button onClick={handleAdd} disabled={todo.length < 3} className='w-1/4 p-2 hover:bg-cyan-950 bg-cyan-800  text-white  rounded-xl'> Save </button>
        </div>

        <input className='mt-4' onChange={toggleFinished} type="checkbox" checked={showFinished} /> Show Finished

        <h2 className='text-lg font-bold mt-2'>Your Todos</h2>

        <div className="todos  mt-5">
          {todos.length === 0 && <div>No Items to Display</div>}
          {todos.map((item, index) => {
            return (
              (showFinished || !item.isCompleted) &&
              <div key={item.id} className="todo w-full flex justify-between gap-2 mt-2">
                <div className='flex gap-3 justify-center items-center '>
                  <input name={index} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />
                  <div className={`font-serif ${item.isCompleted && "line-through"}`} >{item.todo}</div>
                </div>

                <div className="buttons flex gap-2 h-full">
                  <button name={index} onClick={handleEdit} className='bg-fuchsia-600 text-white hover:bg-fuchsia-900 py-2 px-4 rounded-md'><FaEdit /></button>
                  <button name={index} onClick={handleDelete} className='hover:bg-mauve-900 text-white bg-mauve-700 py-2 px-4 rounded-md'><MdDelete /></button>
                </div>
              </div>
            )

          })}
        </div>
      </div>
    </>
  )
}

export default App


