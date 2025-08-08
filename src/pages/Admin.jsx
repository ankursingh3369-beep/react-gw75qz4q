import React, { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Admin() {
  const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
      const [loggedIn, setLoggedIn] = useState(false)
        const [title, setTitle] = useState('')
          const [content, setContent] = useState('')

            async function signIn() {
                const { error } = await supabase.auth.signInWithPassword({ email, password })
                    if (error) alert('Login failed: ' + error.message)
                        else setLoggedIn(true)
                          }

                            async function addPost() {
                                const { error } = await supabase.from('Alex Marvel').insert([{ title, content }])
                                    if (error) alert('Error adding post: ' + error.message)
                                        else {
                                              alert('Post added!')
                                                    setTitle('')
                                                          setContent('')
                                                              }
                                                                }

                                                                  if (!loggedIn) {
                                                                      return (
                                                                            <div style={{ padding: 20 }}>
                                                                                    <h1>Admin Login</h1>
                                                                                            <input
                                                                                                      type="email"
                                                                                                                placeholder="Email"
                                                                                                                          value={email}
                                                                                                                                    onChange={e => setEmail(e.target.value)}
                                                                                                                                              style={{ display: 'block', marginBottom: 10, width: '100%' }}
                                                                                                                                                      />
                                                                                                                                                              <input
                                                                                                                                                                        type="password"
                                                                                                                                                                                  placeholder="Password"
                                                                                                                                                                                            value={password}
                                                                                                                                                                                                      onChange={e => setPassword(e.target.value)}
                                                                                                                                                                                                                style={{ display: 'block', marginBottom: 10, width: '100%' }}
                                                                                                                                                                                                                        />
                                                                                                                                                                                                                                <button onClick={signIn}>Login</button>
                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                          )
                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                              return (
                                                                                                                                                                                                                                                  <div style={{ padding: 20 }}>
                                                                                                                                                                                                                                                        <h1>Add New Post</h1>
                                                                                                                                                                                                                                                              <input
                                                                                                                                                                                                                                                                      placeholder="Title"
                                                                                                                                                                                                                                                                              value={title}
                                                                                                                                                                                                                                                                                      onChange={e => setTitle(e.target.value)}
                                                                                                                                                                                                                                                                                              style={{ display: 'block', marginBottom: 10, width: '100%' }}
                                                                                                                                                                                                                                                                                                    />
                                                                                                                                                                                                                                                                                                          <textarea
                                                                                                                                                                                                                                                                                                                  placeholder="Content"
                                                                                                                                                                                                                                                                                                                          value={content}
                                                                                                                                                                                                                                                                                                                                  onChange={e => setContent(e.target.value)}
                                                                                                                                                                                                                                                                                                                                          style={{ display: 'block', marginBottom: 10, width: '100%', height: 100 }}
                                                                                                                                                                                                                                                                                                                                                />
                                                                                                                                                                                                                                                                                                                                                      <button onClick={addPost}>Add Post</button>
                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                            )
                                                                                                                                                                                                                                                                                                                                                            }