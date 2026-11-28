const AboutPage = () => { 
    return (
        <div style={{ maxWidth: '560px', margin: '0 auto', padding: '20px' }}>
            <h2>About This App</h2>
            <p>
            This application was built with React, React Router, Axios, and SCSS Modules.
            </p>
            <ul>
                <li>Full CRUD operations with REST API</li>
                <li>Debounced search & multi-criteria sorting</li>
                <li>Light & Dark theme persistence</li>
            </ul>
        </div>
  );
};

export default AboutPage;