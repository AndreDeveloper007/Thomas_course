import React from 'react';

const Layout = ({ children }) => {
    return (
        <div className="layout-container">
            <div className="glass-panel main-content">
                {children}
            </div>
            <footer style={{ marginTop: '2rem', fontSize: '0.8rem', opacity: 0.7 }}>
                British Birds Quiz App &copy; {new Date().getFullYear()}
            </footer>
        </div>
    );
};

export default Layout;
