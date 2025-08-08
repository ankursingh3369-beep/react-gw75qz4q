import React, { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [posts, setPosts] = useState([])

    useEffect(() => {
        fetchPosts()
          }, [])

            async function fetchPosts() {
                let { data, error } = await supabase
                      .from('Alex Marvel')
                            .select('*')
                                  .order('created_at', { ascending: false })

                                      if (error) console.log(error)
                                          else setPosts(data)
                                            }

                                              return (
                                                  <div style={{ padding: 20 }}>
                                                        <h1>Home Page</h1>
                                                              {posts.length === 0 && <p>No posts yet.</p>}
                                                                    {posts.map(post => (
                                                                            <div key={post.id} style={{ borderBottom: '1px solid #ccc', marginBottom: 15 }}>
                                                                                      <h2>{post.title}</h2>
                                                                                                <p>{post.content}</p>
                                                                                                          {post.img_text && <img src={post.img_text} alt={post.title} style={{ maxWidth: '100%' }} />}
                                                                                                                    {post.link && (
                                                                                                                                <p><a href={post.link} target="_blank" rel="noreferrer">Read more</a></p>
                                                                                                                                          )}
                                                                                                                                                  </div>
                                                                                                                                                        ))}
                                                                                                                                                            </div>
                                                                                                                                                              )
                                                                                                                                                              }