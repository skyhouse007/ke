import React from 'react';

const Contact = () => {
    return (
        <div className="contact">
            <h2>Contact Us</h2>
            <form>
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Your Email" />
                <input type="tel" placeholder="Phone Number" />
                <textarea placeholder="Message"></textarea>
                <button type="submit">Send Message</button>
            </form>
        </div>
    );
};

export default Contact;