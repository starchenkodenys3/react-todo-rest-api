import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <h1>Welcome to Task Manager! 📝</h1>
            <p>Organize your daily workflow, track progress, and stay productive.</p>
            <Link to="/tasks">Go to My Tasks →</Link>
        </div>
    );

};

export default HomePage;