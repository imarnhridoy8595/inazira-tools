import {Facebook, MessageCircle, Instagram, Send, Youtube} from 'lucide-react';

const shareUrl = 'https://tools.inazira.com';

export default function Footer(){
  return <footer className="site-footer">
    <div className="footer-social">
      <span>Share INAZIRA</span>
      <a className="social fb" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} aria-label="Share on Facebook"><Facebook size={15}/></a>
      <a className="social messenger" href={`https://www.facebook.com/dialog/send?link=${encodeURIComponent(shareUrl)}`} aria-label="Share on Messenger"><MessageCircle size={15}/></a>
      <a className="social wa" href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`} aria-label="Share on WhatsApp"><Send size={15}/></a>
      <a className="social ig" href="https://www.instagram.com/" aria-label="Open Instagram"><Instagram size={15}/></a>
      <a className="social x" href={`https://x.com/intent/post?url=${encodeURIComponent(shareUrl)}`} aria-label="Share on X"><span>𝕏</span></a>
    </div>
    <div className="footer-center"><div className="footer-rights">© 2026 INAZIRA. All rights reserved.</div><div className="footer-links"><a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy-policy">Privacy Policy</a><a href="/terms">Terms</a><a href="/disclaimer">Disclaimer</a></div></div>
    <a className="youtube-btn" href="https://www.youtube.com/" aria-label="Subscribe to INAZIRA on YouTube"><Youtube size={15}/> Subscribe Inazira in Youtube</a>
  </footer>
}
