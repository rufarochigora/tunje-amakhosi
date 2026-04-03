import React from 'react';

export default function SharedFooter() {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{
            marginTop: 'auto',
            backgroundColor: '#1a1a1a',
            color: '#ffffff',
            padding: '30px 20px',
            fontFamily: 'sans-serif'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '30px'
            }}>

                {/* Tunje Amakhosi - Current Brand */}
                <div style={{ flex: '1 1 280px' }}>
                    <h3 style={{ color: '#eec643', marginBottom: '10px', fontSize: '18px' }}>Tunje Amakhosi Security</h3>
                    <p style={{ color: '#ccc', fontSize: '14px', lineHeight: '1.6', margin: '0' }}>
                        Reliable 24/7 security and rapid response services in Bindura, Zimbabwe. Led by Director Lucky Kapiya. We don't just offer protection — we stand with the community.
                    </p>
                </div>

                {/* Back to RC Forge hub */}
                <div style={{ flex: '1 1 280px' }}>
                    <h3 style={{ color: '#25D366', marginBottom: '10px', fontSize: '18px' }}>RC Forge</h3>
                    <p style={{ color: '#ccc', fontSize: '14px', lineHeight: '1.6', margin: '0 0 10px 0' }}>
                        Looking for electronic components, Arduino boards, or robotics gear in Zimbabwe? Visit our partner platform.
                    </p>
                    <a
                        href="https://rc-forge.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#25D366', fontSize: '14px', textDecoration: 'underline', fontWeight: 'bold' }}
                    >
                        Visit RC Forge →
                    </a>
                </div>

            </div>

            <hr style={{ border: '0', borderTop: '1px solid #333', margin: '20px 0' }} />

            <div style={{ textAlign: 'center', color: '#777', fontSize: '12px' }}>
                <p style={{ margin: '0' }}>
                    © {currentYear} Tunje Amakhosi Security. Part of the <a href="https://rc-forge.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: '#25D366', textDecoration: 'none' }}>RC Forge</a> ecosystem. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}