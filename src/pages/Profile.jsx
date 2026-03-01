import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Camera, Maximize2, Mail, Info, Users, Bookmark, FileText } from 'lucide-react';

const Profile = () => {
    const [userData, setUserData] = useState(null);
    const [userPosts, setUserPosts] = useState([]);
    const [activeTab, setActiveTab] = useState('posts');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getUserData();
        getUserPosts();
    }, []);

    async function getUserData() {
        try {
            const { data } = await axios.get('https://route-posts.routemisr.com/users/profile-data', {
                headers: { token: localStorage.getItem('userToken') }
            });
            setUserData(data.user);
        } catch (err) { console.error(err); }
    }

    async function getUserPosts() {
        try {
            const { data } = await axios.get(`https://route-posts.routemisr.com/users/664bcfdf33100236a309995c/posts`, {
                headers: { token: localStorage.getItem('userToken') }
            });
            setUserPosts(data.posts || []);
            setLoading(false);
        } catch (err) { console.error(err); }
    }

    return (
        <div className="profile-bg-gray pb-5">
            <div className="profile-cover-dark" style={{ height: '300px', background: '#0d1b2a' }}>
                <button className="btn-add-cover"><Camera size={14} /> Add cover</button>
            </div>

            <div className="container px-md-5">

                <div className="profile-main-card shadow-sm">
                    <div className="row p-4 align-items-start">


                        <div className="col-lg-7">
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <div className="avatar-wrapper">
                                    <img src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png" className="avatar-img" alt="user" />
                                    <div className="avatar-hover-layer">
                                        <button className="circle-btn"><Maximize2 size={16} /></button>
                                        <button className="circle-btn"><Camera size={16} /></button>
                                    </div>
                                </div>
                                <div>

                                    <h2 className="fw-bold m-0">{userData?.name || "Ahmed Baahnassy"}</h2>
                                    <p className="text-muted m-0">@bahnas22299</p>
                                    <div className="member-badge-pill mt-2">
                                        <Users size={12} /> Route Posts member
                                    </div>
                                </div>
                            </div>


                            <div className="about-content-box">
                                <h6 className="fw-bold mb-3">About</h6>
                                <p className="mb-2"><Mail size={16} className="me-2" /> {userData?.email || "ahmedbahnasy@gmail.com"}</p>
                                <p className="m-0"><Info size={16} className="me-2" /> Active on Route Posts</p>
                            </div>
                        </div>
                        <div className="col-lg-5 ps-lg-4 border-start-line">
                            <div className="d-flex gap-2 mb-3">
                                <div className="stat-card-item"><b>0</b><small>FOLLOWERS</small></div>
                                <div className="stat-card-item"><b>7</b><small>FOLLOWING</small></div>
                                <div className="stat-card-item"><b>0</b><small>BOOKMARKS</small></div>
                            </div>

                            <div className="count-box-blue mb-2">
                                <span>MY POSTS</span>
                                <b>{userPosts.length}</b>
                            </div>
                            <div className="count-box-blue">
                                <span>SAVED POSTS</span>
                                <b>0</b>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="tabs-navigation-strip shadow-sm">
                    <button className={`nav-tab-btn ${activeTab === 'posts' ? 'active' : ''}`} onClick={() => setActiveTab('posts')}>
                        <FileText size={18} /> My Posts
                    </button>
                    <button className={`nav-tab-btn ${activeTab === 'saved' ? 'active' : ''}`} onClick={() => setActiveTab('saved')}>
                        <Bookmark size={18} /> Saved
                    </button>
                </div>
                <div className="content-status-card shadow-sm">
                    {activeTab === 'posts' ? (
                        userPosts.length > 0 ? "List of your posts" : "No posts yet. Be the first one to publish."
                    ) : (
                        "No saved posts yet."
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
