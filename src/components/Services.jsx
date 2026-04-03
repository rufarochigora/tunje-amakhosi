import React from 'react';

const Services = () => {
    const servicesData = [
        {
            title: '🔐 Security Services',
            description: 'Physical presence and asset protection tailored for your peace of mind.',
            items: [
                'Residential security & gated communities',
                'Business & commercial premises protection',
                'Professional static guarding services',
                'High-profile event security',
            ],
        },
        {
            title: '🚨 Reaction Team',
            description: 'Elite, fast-acting units trained to handle high-stress emergency situations.',
            items: [
                '24/7 emergency response dispatch',
                'Rapid deployment tactical units',
                'Scheduled & random patrol services',
                'Alarm system integration support',
            ],
        },
    ];

    return (
        <div style={styles.sectionContainer}>
            {/* Header */}
            <div style={styles.headerArea}>
                <span style={styles.tagline}>WHAT WE DO</span>
                <h2 style={styles.mainHeading}>Professional Security Solutions</h2>
                <p style={styles.subHeading}>
                    Tailored protection strategies for residential, commercial, and emergency needs in Bindura.
                </p>
            </div>

            {/* Emergency Numbers Banner */}
            <div style={styles.numbersBanner}>
                <h3 style={styles.bannerTitle}>Direct Reaction Lines</h3>
                <div style={styles.numbersGrid}>
                    <a href="tel:+263783361601" style={styles.phoneLink}>📞 +263 783 361 601</a>
                    <a href="tel:+263715986166" style={styles.phoneLink}>📞 +263 715 986 166</a>
                    <a href="tel:+263773069548" style={styles.phoneLink}>📞 +263 773 069 548</a>
                </div>
            </div>

            {/* Services Grid */}
            <div style={styles.servicesGrid}>
                {servicesData.map((service, index) => (
                    <div key={index} style={styles.serviceCard}>
                        <h3 style={styles.cardTitle}>{service.title}</h3>
                        <p style={styles.cardDescription}>{service.description}</p>
                        <ul style={styles.itemList}>
                            {service.items.map((item, idx) => (
                                <li key={idx} style={styles.item}>
                                    <span style={styles.bullet}>✔</span> {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    sectionContainer: {
        padding: '80px 50px',
        backgroundColor: '#f4f6f8', // Using the light background
        fontFamily: 'inherit',
    },
    headerArea: {
        textAlign: 'center',
        marginBottom: '40px',
    },
    tagline: {
        color: '#0b2545', // Primary Blue
        fontWeight: 'bold',
        letterSpacing: '2px',
        fontSize: '14px',
    },
    mainHeading: {
        fontSize: '36px',
        color: '#0b2545',
        marginTop: '10px',
        marginBottom: '15px',
    },
    subHeading: {
        fontSize: '16px',
        color: '#555',
        maxWidth: '600px',
        margin: '0 auto',
        lineHeight: '1.6',
    },
    numbersBanner: {
        backgroundColor: '#0b2545',
        color: '#ffffff',
        padding: '30px',
        borderRadius: '8px',
        textAlign: 'center',
        marginBottom: '50px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    },
    bannerTitle: {
        color: '#eec643', // Accent Gold
        marginTop: 0,
        marginBottom: '20px',
        fontSize: '20px',
    },
    numbersGrid: {
        display: 'flex',
        justifyContent: 'center',
        gap: '30px',
        flexWrap: 'wrap',
    },
    phoneLink: {
        color: '#ffffff',
        textDecoration: 'none',
        fontSize: '18px',
        fontWeight: 'bold',
        transition: 'color 0.2s ease',
    },
    servicesGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px',
        maxWidth: '1100px',
        margin: '0 auto',
    },
    serviceCard: {
        backgroundColor: '#ffffff',
        padding: '40px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        borderTop: '5px solid #eec643', // Gold accent on cards
    },
    cardTitle: {
        color: '#0b2545',
        marginTop: 0,
        marginBottom: '10px',
        fontSize: '22px',
    },
    cardDescription: {
        color: '#666',
        fontSize: '15px',
        lineHeight: '1.5',
        marginBottom: '20px',
    },
    itemList: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
    },
    item: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '12px',
        color: '#333',
        fontSize: '15px',
    },
    bullet: {
        color: '#eec643',
        fontWeight: 'bold',
        marginRight: '10px',
    },
};

export default Services;