import React from 'react';

const Community = () => {
    const videos = [
        {
            id: 'CSxfDsFS6xA',
            title: 'Fastest Growing Security Company - Recruitment & Operations',
            source: 'SlyMediaTv',
        },
        {
            id: 'FMA5ud7slcM',
            title: 'Tunje Amakhosi in Action - Apprehending Suspects',
            source: 'Zimquik Television',
        },
    ];

    return (
        <div style={styles.sectionContainer}>
            {/* Header */}
            <div style={styles.headerArea}>
                <span style={styles.tagline}>BEYOND SECURITY</span>
                <h2 style={styles.mainHeading}>Community Impact & Media</h2>
                <p style={styles.subHeading}>
                    We don't just offer protection — we stand with the community and are recognized for our results.
                </p>
            </div>

            <div style={styles.contentLayout}>
                {/* Left Side: The Story (Chevakadzi Village) */}
                <div style={styles.storyCard}>
                    <div style={styles.storyBadge}>FEATURED STORY</div>
                    <h3 style={styles.storyTitle}>Supporting Burn Victims in Chevakadzi Village</h3>
                    <p style={styles.storyParagraph}>
                        When disaster struck Chevakadzi village, Tunje Amakhosi stepped up not just as a security entity, but as community neighbors.
                    </p>
                    <p style={styles.storyParagraph}>
                        Operating as first responders from the private sector, our team mobilized rapidly to provide on-the-ground support. Beyond immediate security and logistical assistance, we organized donations of food, school supplies, and basic necessities for affected families.
                    </p>
                    <div style={styles.storyQuote}>
                        "True security means protecting the dignity and livelihood of our people, not just their property."
                    </div>
                </div>

                {/* Right Side: YouTube Videos */}
                <div style={styles.videoSection}>
                    <h3 style={styles.videoSectionTitle}>Featured Media Coverage</h3>
                    <div style={styles.videoGrid}>
                        {videos.map((video) => (
                            <div key={video.id} style={styles.videoCard}>
                                <div style={styles.iframeWrapper}>
                                    <iframe
                                        title={video.title}
                                        src={`https://www.youtube.com/embed/${video.id}`}
                                        style={styles.iframe}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                                <div style={styles.videoInfo}>
                                    <h4 style={styles.videoTitle}>{video.title}</h4>
                                    <p style={styles.videoSource}>Featured by {video.source}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    sectionContainer: {
        padding: '80px 50px',
        backgroundColor: '#ffffff',
        fontFamily: 'inherit',
    },
    headerArea: {
        textAlign: 'center',
        marginBottom: '50px',
    },
    tagline: {
        color: '#0b2545',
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
    contentLayout: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '40px',
        maxWidth: '1200px',
        margin: '0 auto',
    },
    storyCard: {
        backgroundColor: '#0b2545',
        color: '#ffffff',
        padding: '40px',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    },
    storyBadge: {
        backgroundColor: '#eec643',
        color: '#0b2545',
        alignSelf: 'flex-start',
        padding: '5px 10px',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: 'bold',
        marginBottom: '20px',
    },
    storyTitle: {
        fontSize: '26px',
        marginBottom: '15px',
        color: '#ffffff',
    },
    storyParagraph: {
        fontSize: '15px',
        lineHeight: '1.7',
        color: '#cbd5e1',
        marginBottom: '15px',
    },
    storyQuote: {
        marginTop: '10px',
        borderLeft: '4px solid #eec643',
        paddingLeft: '15px',
        fontStyle: 'italic',
        color: '#eec643',
        fontSize: '16px',
    },
    videoSection: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
    },
    videoSectionTitle: {
        color: '#0b2545',
        fontSize: '22px',
        marginBottom: '20px',
    },
    videoGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '20px',
    },
    videoCard: {
        backgroundColor: '#f4f6f8',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    },
    iframeWrapper: {
        position: 'relative',
        paddingBottom: '56.25%', /* 16:9 Aspect Ratio */
        height: 0,
        overflow: 'hidden',
    },
    iframe: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    videoInfo: {
        padding: '15px',
    },
    videoTitle: {
        fontSize: '15px',
        color: '#0b2545',
        margin: '0 0 5px 0',
    },
    videoSource: {
        fontSize: '12px',
        color: '#777',
        margin: 0,
    },
};

export default Community;