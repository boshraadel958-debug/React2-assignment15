import React, { useState } from 'react';
import { Check, MessageSquare, Heart, Share2, MoreHorizontal, UserPlus } from 'lucide-react';

const Notifications = () => {
    const [filter, setFilter] = useState('all');
    const notificationsData = [
        { id: 1, user: 'aasem', action: 'commented on your post', subtext: 'Great work!', time: '1h', type: 'comment', read: false },
        { id: 2, user: 'Ahmed Bahnasy', action: 'commented on your post', subtext: 'hello?', time: '2d', type: 'comment', read: true },
        { id: 3, user: 'Muhammed Khaled', action: 'liked your post', subtext: 'How are you?', time: '2d', type: 'like', read: true },
        { id: 4, user: 'ahmed', action: 'commented on your post', subtext: 'Check this out', time: '2d', type: 'comment', read: true },
        { id: 5, user: 'Adele Church', action: 'shared your post', subtext: 'kvk', time: '3d', type: 'share', read: true },
        { id: 6, user: 'Mohamed Magdy', action: 'started following you', subtext: '', time: '4d', type: 'follow', read: true },
        { id: 7, user: 'Test User', action: 'liked your photo', subtext: 'Nice shot!', time: '5d', type: 'like', read: true },
        { id: 8, user: 'Route Admin', action: 'shared your post', subtext: 'Important update', time: '1w', type: 'share', read: true },
        { id: 9, user: 'John Doe', action: 'commented on your post', subtext: 'I totally agree with you', time: '1w', type: 'comment', read: true },
        { id: 10, user: 'Sarah Ahmed', action: 'liked your post', subtext: 'Impressive!', time: '2w', type: 'like', read: true },
        { id: 11, user: 'Muhammed Khaled', action: 'commented on your post', subtext: 'Keep it up!', time: '2w', type: 'comment', read: true },
    ];

    const getIcon = (type) => {
        switch (type) {
            case 'comment': return <MessageSquare size={14} className="text-muted" />;
            case 'like': return <Heart size={14} className="text-danger" />;
            case 'share': return <Share2 size={14} className="text-primary" />;
            case 'follow': return <UserPlus size={14} className="text-success" />;
            default: return null;
        }
    };

    return (
        <div className="container mt-4 pb-5 animate-fade-in">
            <div className="bg-white rounded-4 shadow-sm p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <h4 className="fw-bold m-0">Notifications</h4>
                        <p className="text-muted small">Realtime updates for likes, comments, shares, and follows.</p>
                    </div>
                    <button className="btn btn-light btn-sm text-muted fw-bold d-flex align-items-center gap-1 border">
                        <Check size={16} /> Mark all as read
                    </button>
                </div> 
                <div className="d-flex gap-2 mb-4">
                    <button 
                        className={`btn btn-sm px-4 rounded-pill fw-bold ${filter === 'all' ? 'btn-primary' : 'btn-light text-muted border'}`}
                        onClick={() => setFilter('all')}
                    >All</button>
                    <button 
                        className={`btn btn-sm px-4 rounded-pill fw-bold ${filter === 'unread' ? 'btn-primary' : 'btn-light text-muted border'}`}
                        onClick={() => setFilter('unread')}
                    >Unread</button>
                </div>
                <div className="border-top">
                    {notificationsData.map((notif) => (
                        <div key={notif.id} className="d-flex align-items-center justify-content-between py-3 border-bottom hover-bg-light px-2 transition-all">
                            <div className="d-flex align-items-center gap-3">
                                <div className="position-relative">
                                    <img 
                                        src="https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png" 
                                        width="48" height="48" 
                                        className="rounded-circle border" 
                                        alt="avatar" 
                                    />
                                    <div className="position-absolute bottom-0 end-0 bg-white rounded-circle p-1 shadow-sm border" style={{ transform: 'translate(20%, 20%)' }}>
                                        {getIcon(notif.type)}
                                    </div>
                                </div>
                                <div>
                                    <p className="m-0 small">
                                        <span className="fw-bold text-dark">{notif.user}</span> 
                                        <span className="text-secondary ms-1">{notif.action}</span>
                                    </p>
                                    {notif.subtext && <p className="m-0 text-muted small fw-light">{notif.subtext}</p>}
                                    <div className="d-flex align-items-center gap-1 mt-1">
                                        <Check size={12} className="text-muted" />
                                        <span className="text-muted" style={{ fontSize: '11px' }}>Read</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-end">
                                <span className="text-muted small d-block mb-1">{notif.time}</span>
                                <MoreHorizontal size={18} className="text-muted cursor-pointer" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Notifications;