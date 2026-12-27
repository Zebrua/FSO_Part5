import { useEffect, useState, useRef } from 'react'
import { LoginForm, NewBlogForm, BlogInfo } from './components/Forms'
import { getAll } from './services/Request-Handlers'
import Notification from './components/Notification'
import Error from './components/Error'
import Togglable from './components/Togglable'
import {
  BrowserRouter as Router,
  Routes, Route, Link
} from 'react-router-dom'

let token = null

const setToken = newToken => {
  token = `Bearer ${newToken}`
}



const UserHandler = (props) => {

  const [Username, setUsername] = useState('')
  const [Password, setPassword] = useState('')

  return (
    <div>
      <LoginForm
        Username={Username}
        setUsername={setUsername}
        setPassword={setPassword}
        Password={Password}
        setMess={props.setMess}
        setMessage={props.setMessage}
        setToken={setToken}
        setAuthName={props.setAuthName}
        setUser={props.setUser} />
    </div>
  )
}

const NewBlog = (props) => {
  const [Title, setTitle] = useState('')
  const [Adress, setAdress] = useState('')

  return (
    <div>
      <NewBlogForm
        Title={Title}
        setTitle={setTitle}
        Adress={Adress}
        setAdress={setAdress}
        Blogs={props.Blogs}
        setBlogs={props.setBlogs}
        User={props.User}
        token={token}
        setMess={props.setMess}
        setMessage={props.setMessage}
      />
    </div>

  )
}

const Display = (props) => {

  let blog_list = props.Blogs.sort((b1, b2) => b2.likes - b1.likes)
  return (
    <dl title='blogs'>
      <div>
        {blog_list.map((blog) => (
          <>
            <dt key={blog.id}><Link to={`/blogs/${blog.id}`}>{blog.title}</Link ></dt>
          </>
        ))}
      </div>
    </dl >
  )
}


const App = () => {

  const [Blogs, setBlogs] = useState([])
  const [Message, setMessage] = useState(null)
  const [Mess, setMess] = useState(null)
  const [User, setUser] = useState(false)
  const [AuthName, setAuthName] = useState(null)

  useEffect(() => {
    getAll()
      .then(blogs => {
        setBlogs(blogs)
      })
  }, [])

  useEffect(() => {
    const loggedUser = window.localStorage.getItem('loggedUserData')
    if (loggedUser) {
      const user = JSON.parse(loggedUser)
      setUser(user)
      setAuthName(user.user.name)
      setToken(user.token)
      setTimeout(() => {
        window.localStorage.removeItem('loggedUserData')
      }, 3600000)
    }
  }, [])

  return (
    <Router>
      <div>
        <h1>Blogs</h1>
        <Error Mess={Mess} />
        <Notification Message={Message} />
        <>
          <Link style={{ padding: 5 }} to="/">Home</Link>
          {!User && <><Link style={{ padding: 5 }} to="/login">Login</Link></>}
          {User && <><Link style={{ padding: 5 }} to="/create">New Blog</Link>
            <button onClick={() => { window.localStorage.removeItem('loggedUserData'); setUser(false); setAuthName(null) }}>Log out</button>
          </>}
        </>

        <Routes>
          <Route path="/" element={<><h2>Existing Blogs</h2>
            <Display Blogs={Blogs} setBlogs={setBlogs} setMessage={setMessage} setMess={setMess} User={User} AuthName={AuthName} /> </>
          } />
          <Route path="/blogs/:id" element={<><BlogInfo
            Blogs={Blogs}
            setBlogs={setBlogs}
            setMess={setMess}
            setMessage={setMessage}
            AuthName={AuthName}
            token={token}
          /></>} />
          <Route path="/create" element={<> {User && (
            <div>
              <NewBlog User={User} Blogs={Blogs} setBlogs={setBlogs} setMessage={setMessage} setMess={setMess} />
            </div>)}</>
          } />
          <Route path="/login" element={<>{!User && (
            <div>
              <UserHandler setMessage={setMessage} setMess={setMess} setUser={setUser} setAuthName={setAuthName} />
            </div>)}</>
          } />
        </Routes>
      </div>
    </Router>
  )
}

export default App
