import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Layout, Users, Globe, Bookmark, Image, Smile, Send, MoreHorizontal, MessageSquare, Search, Newspaper, Sparkles, UserCircle, Settings, LogOut } from 'lucide-react';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('feed');
    const [content, setContent] = useState('');
    const [selectedImage, setSelectedImage] = useState(null);
    const [privacy, setPrivacy] = useState('public');
    const [showEmoji, setShowEmoji] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [savedPostIds, setSavedPostIds] = useState(JSON.parse(localStorage.getItem('savedPosts')) || []);

    useEffect(() => {
        getAllPosts();
    }, []);

    async function getAllPosts() {
        try {
            const token = localStorage.getItem('userToken');

            if (!token) {
                console.error("No token found!");
                navigate('/login');
                return;
            }

            const { data } = await axios.get('https://route-posts.routemisr.com/posts', {
                headers: {
                    token: token,
                    'Content-Type': 'application/json'
                }
            });

            console.log("Posts fetched:", data);

            if (data.success && data.data?.posts) {
                setPosts(data.data.posts);
            } else if (data.posts) {
                setPosts(data.posts);
            } else {
                setPosts([]);
            }
        } catch (err) {
            console.error("Get Posts Error:", err);
            console.error("Error Response:", err.response?.data);


            if (err.response?.status === 401) {
                localStorage.removeItem('userToken');
                navigate('/login');
            }
        } finally {
            setLoading(false);
        }
    }


    async function handleCreatePost() {

        if (!content && !selectedImage) {
            alert("Please write something or choose an image");
            return;
        }

        const formData = new FormData();

        if (content && content.trim() !== '') {
            formData.append('content', content.trim());
        }


        formData.append('privacy', privacy);

        if (selectedImage) {
            formData.append('image', selectedImage);
        }

        try {
            const response = await axios.post(
                'https://route-posts.routemisr.com/posts',
                formData,
                {
                    headers: {
                        token: localStorage.getItem('userToken')
                    }
                }
            );

            const { data, success } = response.data;

            if (success) {
                setContent('');
                setSelectedImage(null);
                getAllPosts();
                console.log("Post created successfully!");
            }

        } catch (err) {
            console.error("Create Post Error:", err);
            alert(err.response?.data?.message || "Failed to create post");
        }
    }


    const toggleSave = (postId) => {
        const updated = savedPostIds.includes(postId)
            ? savedPostIds.filter(id => id !== postId)
            : [...savedPostIds, postId];
        setSavedPostIds(updated);
        localStorage.setItem('savedPosts', JSON.stringify(updated));
    };

    const displayPosts = posts.filter(post => {
        if (activeTab === 'myPosts') return post.user?.name === "Ahmed Baahnassy";
        if (activeTab === 'saved') return savedPostIds.includes(post._id);
        if (activeTab === 'community') return post.image;
        return true;
    });

    return (
        <div className="min-vh-100 pb-5">

            <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm py-2 px-4">
                <div className="container-fluid d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">                        <img src="https://route-posts.routemisr.com/route.png" alt="Route Logo" style={{ width: '45px', height: '45px', borderRadius: '50px', padding: '5px', objectFit: 'contain' }} />
                        <h5 className="fw-bold m-0 ms-2" style={{ color: '#092c73' }}>Route Posts</h5>
                    </div>

                    <div className="d-flex bg-light rounded-pill p-1 px-2">
                        <button className={`btn btn-sm px-3 fw-bold rounded-pill d-flex align-items-center gap-2 ${activeTab === 'feed' ? 'bg-white shadow-sm text-primary' : 'text-muted'}`} onClick={() => setActiveTab('feed')}>
                            <Newspaper size={18} /> Feed
                        </button>
                        <button className="btn btn-sm px-3 text-muted fw-bold d-flex align-items-center gap-2" onClick={() => navigate('/profile/me')}>
                            <Users size={18} /> Profile
                        </button>

                        <div
                            className={`position-relative d-flex align-items-center px-3 cursor-pointer ${activeTab === 'notifications' ? 'text-primary' : 'text-muted'}`}
                            onClick={() => navigate('/notifications')}
                            style={{ cursor: 'pointer' }}
                        >
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '10px' }}>
                                11
                            </span>
                            <MessageSquare size={18} />
                            <span className="ms-1 small fw-bold">Notifications</span>
                        </div>
                    </div>


                    <div className="position-relative">
                        <div
                            className="d-flex align-items-center gap-2 border rounded-pill p-1 px-2 bg-light cursor-pointer"
                            onClick={() => setShowUserMenu(!showUserMenu)}
                        >
                            <img src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png" width="30" height="30" className="rounded-circle" alt="user" />
                            <span className="fw-bold small">Ahmed Baahnassy</span>
                            <MoreHorizontal size={16} />
                        </div>


                        {showUserMenu && (
                            <div className="custom-card position-absolute end-0 mt-2 p-2 shadow-lg animate-fade-in" style={{ width: '200px', zIndex: 1000, backgroundColor: 'white' }}>
                                <div className="nav-item-custom p-2 d-flex align-items-center gap-2 cursor-pointer" onClick={() => { navigate('/profile/me'); setShowUserMenu(false); }}>
                                    <UserCircle size={18} className="text-muted" /> Profile
                                </div>
                                <div className="nav-item-custom p-2 d-flex align-items-center gap-2 cursor-pointer">
                                    <Settings size={18} className="text-muted" /> Settings
                                </div>
                                <hr className="my-1" />
                                <div className="nav-item-custom p-2 d-flex align-items-center gap-2 cursor-pointer text-danger fw-bold" onClick={() => { localStorage.removeItem('userToken'); navigate('/login'); }}>
                                    <LogOut size={18} /> Logout
                                </div>
                            </div>)}
                    </div>
                </div>
            </nav>

            <div className="container mt-4">
                <div className="row g-4">

                    <div className="col-lg-2">
                        <div className="custom-card p-3 sticky-top" style={{ top: '80px' }}>
                            <div className={`nav-item-custom p-3 d-flex align-items-center gap-3 cursor-pointer fw-bold ${activeTab === 'feed' ? 'nav-item-active' : 'text-muted'}`} onClick={() => setActiveTab('feed')}>
                                <Newspaper size={22} /> Feed
                            </div>
                            <div className={`nav-item-custom p-3 d-flex align-items-center gap-3 cursor-pointer fw-bold ${activeTab === 'myPosts' ? 'nav-item-active' : 'text-muted'}`} onClick={() => setActiveTab('myPosts')}>
                                <Sparkles size={22} /> My Posts
                            </div>
                            <div className={`nav-item-custom p-3 d-flex align-items-center gap-3 cursor-pointer fw-bold ${activeTab === 'community' ? 'nav-item-active' : 'text-muted'}`} onClick={() => setActiveTab('community')}>
                                <Globe size={22} /> Community
                            </div>
                            <div className={`nav-item-custom p-3 d-flex align-items-center gap-3 cursor-pointer fw-bold ${activeTab === 'saved' ? 'nav-item-active' : 'text-muted'}`} onClick={() => setActiveTab('saved')}>
                                <Bookmark size={22} /> Saved
                            </div>
                        </div>
                    </div>


                    <div className="col-lg-7">
                        <div className="custom-card p-3 mb-4">
                            <div className="d-flex gap-3 align-items-start mb-3">
                                <img src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png" width="45" height="45" className="rounded-circle" alt="me" />
                                <div className="w-100">
                                    <h6 className="m-0 fw-bold">Ahmed Baahnassy</h6>

                                    <select className="form-select form-select-sm border-0 bg-light rounded-pill w-auto mt-1" style={{ fontSize: '12px' }} onChange={(e) => setPrivacy(e.target.value)}>
                                        <option value="Public">🌍 public</option>
                                        <option value="Followers">👥 following</option>
                                        <option value="Only me">🔒 only_me</option>
                                    </select>
                                    <textarea className="form-control border-0 bg-light rounded-4 mt-2" rows="3" placeholder="What's on your mind, Ahmed?" value={content} onChange={(e) => setContent(e.target.value)}></textarea>
                                </div>
                            </div>

                            {selectedImage && (
                                <div className="position-relative mb-2">
                                    <img src={URL.createObjectURL(selectedImage)} className="w-100 rounded-3" style={{ maxHeight: '200px', objectFit: 'cover' }} alt="preview" />
                                    <button className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2 rounded-circle" onClick={() => setSelectedImage(null)}>X</button>
                                </div>
                            )}

                            <hr className="my-2" />                            <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex gap-3">
                                    <label className="text-muted small fw-bold cursor-pointer m-0">
                                        <Image size={18} className="text-success me-1" /> Photo/video
                                        <input type="file" className="d-none" accept="image/*" onChange={(e) => setSelectedImage(e.target.files[0])} />
                                    </label>
                                    <span className="text-muted small fw-bold cursor-pointer" onClick={() => setShowEmoji(!showEmoji)}>
                                        <Smile size={18} className="text-warning me-1" /> Feeling/activity
                                    </span>
                                </div>
                                <button className="btn btn-primary px-4 fw-bold rounded-3" onClick={handleCreatePost} disabled={!content && !selectedImage}>
                                    Post <Send size={16} className="ms-1" />
                                </button>
                            </div>

                            {showEmoji && (
                                <div className="mt-2 p-2 border rounded bg-light" style={{ maxHeight: '120px', overflowY: 'auto' }}>
                                    {['😊', '😂', '❤️', '😍', '👍', '🔥', '🙌'].map(emoji => (
                                        <span key={emoji} className="fs-4 p-1 cursor-pointer" onClick={() => { setContent(content + emoji); setShowEmoji(false); }}>{emoji}</span>
                                    ))}
                                </div>
                            )}
                        </div>


                        {displayPosts.length > 0 ? displayPosts.map((p) => (
                            <div key={p._id} className="custom-card mb-4 overflow-hidden">
                                <div className="p-3 d-flex justify-content-between align-items-center">
                                    <div className="d-flex align-items-center gap-2 cursor-pointer" onClick={() => navigate(`/profile/${p.user?._id}`)}>
                                        <img src={p.user?.profilePhoto || "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"} width="40" height="40" className="rounded-circle border" alt="author" />
                                        <div>
                                            <h6 className="m-0 fw-bold">{p.user?.name}</h6>
                                            <small className="text-muted">Public · 2d</small>
                                        </div>
                                    </div>
                                    <button className="btn btn-light btn-sm rounded-circle" onClick={() => toggleSave(p._id)}>
                                        <Bookmark size={18} fill={savedPostIds.includes(p._id) ? "#092c73" : "none"} color={savedPostIds.includes(p._id) ? "#092c73" : "currentColor"} />
                                    </button>
                                </div>
                                <div className="px-3 pb-3"><p>{p.content}</p></div>
                                {p.image && <img src={p.image} className="w-100" style={{ maxHeight: '400px', objectFit: 'cover' }} alt="post" />}
                            </div>
                        )) : (
                            <div className="text-center p-5 custom-card">
                                <h6 className="text-muted">No posts found in {activeTab} yet.</h6>
                            </div>
                        )}
                    </div>

                    <div className="col-lg-3">
                        <div className="bg-white rounded-4 shadow-sm p-3">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h6 className="fw-bold m-0">Suggested Friends</h6>
                                <span className="text-muted small">5</span>
                            </div>

                            <div className="mb-3 position-relative">
                                <Search className="position-absolute top-50 start-0 translate-middle-y ms-2 text-muted" size={14} />
                                <input type="text" className="form-control form-control-sm ps-4 border-0 bg-light rounded-pill" placeholder="Search friends..." />
                            </div>

                            {[
                                { name: 'mohamed', followers: 28 },
                                { name: 'medosmagdyyy', followers: 22 },
                                { name: 'medosmagdyy', followers: 17 },
                                { name: 'Ahmed Bahnasy', followers: 17 },
                                { name: 'medosmagdyyy', followers: 16 },
                            ].map((user, i) => (
                                <div key={i} className="bg-white border rounded-4 p-3 mb-3 shadow-sm hover-shadow transition-all">
                                    <div className="d-flex align-items-center justify-content-between mb-2">
                                        <div className="d-flex align-items-center gap-2 cursor-pointer" onClick={() => navigate(`/profile/${i}`)}>
                                            <img src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png" width="40" className="rounded-circle" alt="u" />
                                            <div>
                                                <div className="fw-bold small">{user.name}</div>
                                                <div className="text-muted small" style={{ fontSize: '10px' }}>route user</div>
                                            </div>
                                        </div>
                                        <button className="btn btn-light btn-sm rounded-pill text-primary fw-bold border">
                                            <Users size={14} className="me-1" /> Follow
                                        </button>
                                    </div>
                                    <div className="d-flex gap-3 mt-2 border-top pt-2">
                                        <span className="text-muted" style={{ fontSize: '11px' }}>{user.followers} followers</span>
                                        <span className="text-muted" style={{ fontSize: '11px' }}>1 mutual</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
