import { addBlog, handleLogin, updateLikes, deleteBlog } from '../services/Response-Handlers'
import { getAll } from '../services/Request-Handlers'
import { useParams, redirect } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'

const LoginForm = ({ Username, setUsername, setPassword, Password, setMess, setMessage, setToken, setAuthName, setUser }) => {
  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={event => handleLogin(Username, setUsername, Password, setPassword, setMess, setMessage, setToken, setAuthName, setUser).then(setTimeout(() => { window.location.replace(window.location.origin) }, 6000))}>
        <div>
          <label>
            Username
            <input
              type='text'
              value={Username}
              onChange={event => setUsername(event.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            Password
            <input
              type='password'
              value={Password}
              onChange={event => setPassword(event.target.value)}
            />
          </label>
        </div>
        <button type="submit">login</button>
      </form>
    </div>
  )
}

const NewBlogForm = ({ Title, setTitle, Adress, setAdress, Blogs, setBlogs, User, token, setMess, setMessage }) => {
  return (
    <div>
      <form onSubmit={event => addBlog(event, Title, setTitle, Adress, setAdress, Blogs, setBlogs, User, token, setMess, setMessage)}>
        <div>
          <label>
            title:
            <input
              type='text'
              value={Title}
              onChange={event => setTitle(event.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            url:
            <input
              type='text'
              value={Adress}
              onChange={event => setAdress(event.target.value)}
            />
          </label>
        </div>
        <button type="submit">add</button>
      </form>
    </div>
  )
}

const BlogInfo = ({ Blogs, setBlogs, setMess, setMessage, AuthName, token }) => {
  const id = useParams().id
  if (Blogs[0] == undefined) {
    return (<><redirect path="/" /></>)
  }
  const blog = Blogs.find(n => n.id == id)

  const DelBut = (props) => {
    if (props.author == props.AuthName) {
      return (<button onClick={() => deleteBlog(blog, Blogs, setBlogs, setMess, setMessage, token).then(setTimeout(() => { window.location.replace(window.location.origin) }, 6000))
      }> Delete</button >)
    }
  }
  const LikeBut = (props) => {
    if (props.AuthName) {
      return (<button onClick={() => updateLikes(blog, Blogs, setBlogs, setMess, setMessage)}>Like</button>)
    }
  }
  return (
    <>
      <dd>{blog.url}</dd>
      <dd title='likes'>{blog.likes}
        {LikeBut({ AuthName: AuthName })}
      </dd>
      <dd>{blog.author}</dd>
      {DelBut({ author: blog.author, AuthName: AuthName })}
      <div />
    </>
  )
}

export {
  LoginForm,
  NewBlogForm,
  BlogInfo
}
