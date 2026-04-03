import React from 'react';

const Contact = () => {
    return (
        <div style={styles.sectionContainer}>
            <div style={styles.contactCard}>
                <span style={styles.tagline}>GET IN TOUCH</span>
                <h2 style={styles.heading}>Talk to Our Directors Directly</h2>
                <p style={styles.subHeading}>
                    Whether you need immediate security deployment or want to discuss a customized protection plan in Bindura, reach out to our team right now.
                </p>

                <div style={styles.actionGrid}>
                    {/* Call Card */}
                    <div style={styles.actionCard}>
                        <div style={styles.icon}>📞</div>
                        <h3 style={styles.cardTitle}>Call Operations</h3>
                        <p style={styles.cardText}>For direct inquiries and corporate contracts.</p>
                        <a href="tel:+263715986166" style={styles.phoneLink}>+263 71 598 6166</a>
                    </div>

                    {/* WhatsApp Card */}
                    <div style={styles.actionCard}>
                        <div style={styles.icon}>💬</div>
                        <h3 style={styles.cardTitle}>WhatsApp Us</h3>
                        <p style={styles.cardText}>Fast, text-based operations and quotes.</p>
                        <a href="https://wa.me/263775656320" target="_blank" rel="noopener noreferrer" style={styles.whatsappLink}>
                            Send a Message
                        </a>
                    </div>
                </div>
            </div>

            {/* Footer copyright */}
            <div style={styles.footer}>
                <p>&copy; {new Date().getFullYear()} Tunje Amakhosi Security. All Rights Reserved.</p>
            </div>
        </div>
    );
};

const styles = {
    sectionContainer: {
        padding: '80px 50px 30px 50px',
        backgroundColor: '#f4f6f8',
        fontFamily: 'inherit',
    },
    contactCard: {
        backgroundColor: '#0b2545',
        color: '#ffffff',
        padding: '50px',
        borderRadius: '8px',
        textAlign: 'center',
        maxWidth: '1000px',
        margin: '0 auto 40px auto',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    },
    tagline: {
        color: '#eec643',
        fontWeight: 'bold',
        letterSpacing: '2px',
        fontSize: '14px',
    },
    heading: {
        fontSize: '32px',
        marginTop: '10px',
        marginBottom: '15px',
    },
    subHeading: {
        fontSize: '16px',
        color: '#cbd5e1',
        maxWidth: '600px',
        margin: '0 auto 40px auto',
        lineHeight: '1.6',
    },
    actionGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '30px',
    },
    actionCard: {
        backgroundColor: '#ffffff',
        padding: '30px',
        borderRadius: '8px',
        color: '#333',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    },
    icon: {
        fontSize: '30px',
        marginBottom: '15px',
    },
    cardTitle: {
        fontSize: '20px',
        color: '#0b2545',
        margin: '0 0 10px 0',
    },
    cardText: {
        color: '#666',
        fontSize: '14px',
        marginBottom: '20px',
    },
    phoneLink: {
        display: 'inline-block',
        backgroundColor: '#0b2545',
        color: '#ffffff',
        padding: '10px 20px',
        borderRadius: '4px',
        fontWeight: 'bold',
        textDecoration: 'none',
        transition: 'background-color 0.2s',
    },
    whatsappLink: {
        display: 'inline-block',
        backgroundColor: '#25D366',
        color: '#ffffff',
        padding: '10px 20px',
        borderRadius: '4px',
        fontWeight: 'bold',
        textDecoration: 'none',
        transition: 'background-color 0.2s',
    },
    footer: {
        textAlign: 'center',
        color: '#777',
        fontSize: '14px',
        marginTop: '40px',
    }
};

export default Contact;