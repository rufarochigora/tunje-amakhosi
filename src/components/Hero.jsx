import React from 'react';
// Importing both logos
import mainLogo from '../assets/tunjeamakhosilogo.png';
import reactionLogo from '../assets/reactionteam.jpeg';

// ✅ MOVED OUTSIDE: This fixes the "cannot create components during render" error
const BrandText = ({ suffix = '' }) => (
    <div style={styles.brandTextContainer}>
        <span style={styles.textBlack}>TUNJE </span>
        <span style={styles.textBlue}>AMAKHOSI </span>
        <span style={styles.textLightGrey}>Security company {suffix}</span>
    </div>
);

const Hero = () => {
    // Smooth scroll function
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div style={styles.heroContainer}>
            {/* 🚨 Emergency Banner */}
            <div style={styles.emergencyBanner}>
                🚨 24/7 Rapid Response Available in Bindura
            </div>

            {/* 🖥️ Header Section (The white strip holding the logos) */}
            <header style={styles.headerSection}>
                {/* Top Left: Main Logo Block */}
                <div style={styles.logoBlock}>
                    <img src={mainLogo} alt="Tunje Amakhosi Main Logo" style={styles.mainLogoImage} />
                    <BrandText />
                </div>

                {/* Top Right: Reaction Team Logo Block */}
                <div style={styles.logoBlockReaction}>
                    <img src={reactionLogo} alt="Tunje Amakhosi Reaction Team Logo" style={styles.reactionLogoImage} />
                    <BrandText suffix="reaction team" />
                </div>
            </header>

            {/* 🗺️ Navigation Menu */}
            <nav style={styles.navbar}>
                <ul style={styles.navLinks}>
                    <li style={styles.navItem} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</li>
                    <li style={styles.navItem} onClick={() => scrollToSection('community')}>About</li>
                    <li style={styles.navItem} onClick={() => scrollToSection('services')}>Services</li>
                    <li style={styles.navItem} onClick={() => scrollToSection('community')}>Community</li>
                    <li style={styles.navItem} onClick={() => scrollToSection('contact')}>Contact</li>
                </ul>
                <button style={styles.navBtn} onClick={() => scrollToSection('contact')}>Call Now</button>
            </nav>

            {/* 💥 Hero Content */}
            <div style={styles.heroContent}>
                <h2 style={styles.subTitle}>SIGOLA KAPIYA</h2>
                <h1 style={styles.mainTitle}>Reliable Protection Services in Bindura</h1>
                <p style={styles.paragraph}>
                    "We don’t just offer protection — we stand with the community." Tunje Amakhosi Security is your trusted partner in safeguarding what matters most.
                </p>

                <div style={styles.btnGroup}>
                    <button className="btn-primary" onClick={() => scrollToSection('contact')}>Request Protection</button>
                    <a href="https://wa.me/263775656320" target="_blank" rel="noopener noreferrer" style={styles.btnSecondary}>
                        Chat on WhatsApp
                    </a>
                </div>
            </div>
        </div>
    );
};

const styles = {
    heroContainer: {
        background: 'linear-gradient(rgba(11, 37, 69, 0.85), rgba(11, 37, 69, 0.85)), url("https://via.placeholder.com/1200x800") no-repeat center center/cover',
        color: '#ffffff',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
    },
    emergencyBanner: {
        backgroundColor: '#d90429',
        color: '#fff',
        textAlign: 'center',
        padding: '8px 0',
        fontWeight: 'bold',
        fontSize: '14px',
        position: 'relative',
        zIndex: 10,
    },
    headerSection: {
        backgroundColor: '#ffffff',
        display: 'flex',
        justifyContent: 'space-between',
        padding: '20px 50px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        position: 'relative',
        zIndex: 5,
    },
    logoBlock: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
    },
    logoBlockReaction: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
    },
    mainLogoImage: {
        height: '60px',
        width: 'auto',
        marginBottom: '8px',
    },
    reactionLogoImage: {
        height: '60px',
        width: 'auto',
        marginBottom: '8px',
        borderRadius: '4px',
    },
    brandTextContainer: {
        fontSize: '13px',
        fontWeight: 'bold',
        textAlign: 'inherit',
    },
    textBlack: {
        color: '#000000',
    },
    textBlue: {
        color: '#0b2545',
    },
    textLightGrey: {
        color: '#666666',
        fontWeight: 'normal',
    },
    navbar: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px 0',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    navLinks: {
        display: 'flex',
        listStyle: 'none',
        gap: '30px',
        margin: '0 0 15px 0',
        padding: 0,
    },
    navItem: {
        color: '#cbd5e1',
        cursor: 'pointer',
        fontWeight: 'bold',
        transition: 'color 0.2s ease',
    },
    navBtn: {
        backgroundColor: 'transparent',
        border: '2px solid #eec643',
        color: '#eec643',
        padding: '10px 20px',
        borderRadius: '4px',
        fontWeight: 'bold',
        cursor: 'pointer',
    },
    heroContent: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '40px 20px',
    },
    subTitle: {
        color: '#eec643',
        letterSpacing: '3px',
        fontSize: '18px',
        marginBottom: '10px',
    },
    mainTitle: {
        fontSize: '48px',
        maxWidth: '800px',
        marginBottom: '20px',
    },
    paragraph: {
        fontSize: '18px',
        maxWidth: '600px',
        lineHeight: '1.6',
        marginBottom: '30px',
        color: '#cbd5e1',
    },
    btnGroup: {
        display: 'flex',
        gap: '20px',
    },
    btnSecondary: {
        backgroundColor: '#25D366',
        color: '#fff',
        padding: '12px 24px',
        borderRadius: '4px',
        fontWeight: 'bold',
        border: 'none',
        cursor: 'pointer',
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
};

export default Hero;