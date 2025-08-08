import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Admin from './pages/Admin'

export default function App() {
  return (
      <Router>
            <nav style={{ padding: '1rem', backgroundColor: '#222', color: 'white' }}>
                    <Link to="/" style={{ color: 'white', marginRight: 20 }}>Home</Link>
                            <Link to="/admin" style={{ color: 'white' }}>Admin</Link>
                                  </nav>
                                        <Routes>
                                                <Route path="/" element={<Home />} />
                                                        <Route path="/admin" element={<Admin />} />
                                                                <Route path="*" element={<Navigate to="/" />} />
                                                                      </Routes>
                                                                          </Router>
                                                                            )
                                                                            }