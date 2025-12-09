import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {

    const now = new Date();
    const time = now.getFullYear(); 

    return (
        <div className='footer' id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">
                    <img src={assets.logo} alt="" />
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad perspiciatis cupiditate exercitationem adipisci explicabo consectetur commodi voluptatem rem sequi, praesentium voluptates quisquam nemo minima tenetur magni est dolor dolorem excepturi!</p>
                    <div className="footer-social-icons">
                        <img src={assets.facebook_icon} alt="" />
                        <img src={assets.twitter_icon} alt="" />
                        <img src={assets.linkedin_icon} alt="" />
                    </div>
                </div>
                <div className="footer-content-center">
                    <h2>Company</h2>
                    <ul>
                        <a href="#navbar"><li>Home</li></a>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>Privacy policy</li>
                    </ul>
                </div>
                <div className="footer-content-right">
                    <h2>Get in touch</h2>
                    <ul>
                        <li>+221-77-xxx-xx-xx</li>
                        <li>contact@tomato.com</li>
                    </ul>
                </div>

            </div>
            <hr />
            <p className="footer-copyright">Copyright {time} © Tomato.com - All Right Reserved.</p>
        </div>
    )
}

export default Footer
