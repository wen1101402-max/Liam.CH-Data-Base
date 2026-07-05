import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Guestbook.css';

const Guestbook = () => {
  const [likes, setLikes] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load data from LocalStorage (Mock Backend)
  useEffect(() => {
    const savedLikes = parseInt(localStorage.getItem('liamch_likes') || '0', 10);
    const savedHasLiked = localStorage.getItem('liamch_has_liked') === 'true';
    const savedComments = JSON.parse(localStorage.getItem('liamch_comments') || '[]');
    
    setLikes(savedLikes);
    setHasLiked(savedHasLiked);
    setComments(savedComments);
  }, []);

  const handleLike = () => {
    if (hasLiked) return;
    
    const newLikes = likes + 1;
    setLikes(newLikes);
    setHasLiked(true);
    
    // Save to LocalStorage
    localStorage.setItem('liamch_likes', newLikes.toString());
    localStorage.setItem('liamch_has_liked', 'true');
  };

  
  const badWords = ['幹', '靠杯', '靠北', '沙小', '三小', '媽的', '白痴', '智障', '賤', '垃圾', '去死', 'fuck', 'shit', 'bitch', 'asshole'];

  const containsBadWords = (text) => {
    return badWords.some(word => text.toLowerCase().includes(word));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    if (containsBadWords(name) || containsBadWords(message)) {
      alert('口說好話、心想好事~~');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate network delay for effect
    setTimeout(() => {
      const newComment = {
        id: Date.now(),
        name: name.trim(),
        message: message.trim(),
        date: new Date().toLocaleDateString('ja-JP', { year: 'numeric', month: '2-digit', day: '2-digit' })
      };
      
      const updatedComments = [newComment, ...comments];
      setComments(updatedComments);
      
      // Save to LocalStorage
      localStorage.setItem('liamch_comments', JSON.stringify(updatedComments));
      
      setName('');
      setMessage('');
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <section className="guestbook-section" id="guestbook">
      <div className="guestbook-container">
        
        <div className="guestbook-header">
          <h2 className="guestbook-title">芳名帳<span style={{ display: "block", fontSize: "0.45em", marginTop: "0.2rem", letterSpacing: "0.3em", opacity: 0.6, fontFamily: "sans-serif" }}>Guestbook</span></h2>
          <p className="guestbook-subtitle">留下您的足跡與回饋，成為一期一會的見證。</p>
        </div>

        <div className="like-section">
          <motion.button 
            className={`like-btn ${hasLiked ? 'liked' : ''}`}
            onClick={handleLike}
            whileHover={!hasLiked ? { scale: 1.05 } : {}}
            whileTap={!hasLiked ? { scale: 0.95 } : {}}
          >
            <span className="like-icon">{hasLiked ? '🌸' : '💮'}</span>
            <span className="like-text" style={{display:"flex", flexDirection:"column", alignItems:"center", lineHeight:1.2}}>{hasLiked ? '感謝您的雅賞' : <>賞<span style={{fontSize:"0.6em", opacity:0.7}}>Like</span></>}</span>
          </motion.button>
          <div className="like-counter">
            <span className="count-number">{likes}</span>
            <span className="count-label">人已駐足</span>
          </div>
        </div>

        <div className="guestbook-grid">
          <div className="guestbook-form-area">
            <form onSubmit={handleSubmit} className="guestbook-form">
              <div className="form-group">
                <label htmlFor="gb-name" style={{display:"flex", alignItems:"baseline", gap:"0.5rem"}}>留名 <span style={{fontSize:"0.7em", opacity:0.6}}>Name</span></label>
                <input 
                  type="text" 
                  id="gb-name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="您的名字或化名"
                  maxLength={30}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="gb-message" style={{display:"flex", alignItems:"baseline", gap:"0.5rem"}}>隻言片語 <span style={{fontSize:"0.7em", opacity:0.6}}>Message</span></label>
                <textarea 
                  id="gb-message" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="寫下您對這些畫面的感受..."
                  rows={4}
                  maxLength={500}
                  required
                />
              </div>
              <motion.button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting || !name.trim() || !message.trim()}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? '落款中...' : <div style={{display:'flex', flexDirection:'column', alignItems:'center', lineHeight:1.2}}>落款<span style={{fontSize:'0.6em', opacity:0.7, marginTop:'2px'}}>Submit</span></div>}
              </motion.button>
            </form>
          </div>

          <div className="guestbook-feed-area">
            <h3 className="feed-title">過客留言</h3>
            <div className="comments-list">
              <AnimatePresence>
                {comments.length === 0 ? (
                  <motion.p 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }}
                    className="empty-feed"
                  >
                    尚無留言，成為第一位落款的過客。
                  </motion.p>
                ) : (
                  comments.map(comment => (
                    <motion.div 
                      key={comment.id}
                      className="comment-card"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="comment-header">
                        <span className="comment-author">{comment.name}</span>
                        <span className="comment-date">{comment.date}</span>
                      </div>
                      <p className="comment-body">{comment.message}</p>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guestbook;
