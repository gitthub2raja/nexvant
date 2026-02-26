import { Link } from 'react-router-dom';

interface PageHeaderProps {
    title: string;
    breadcrumb: string;
}

const PageHeader = ({ title, breadcrumb }: PageHeaderProps) => {
    return (
        <section className="page-header" style={{
            backgroundColor: 'var(--bg-light)',
            padding: '80px 0 60px',
            borderBottom: '1px solid #e1e1e1',
            textAlign: 'center'
        }}>
            <div className="container">
                <h1 style={{ fontSize: '42px', color: 'var(--secondary-color)', marginBottom: '15px' }}>{title}</h1>
                <div style={{ color: 'var(--text-muted)', fontSize: '15px', fontWeight: 600 }}>
                    <Link to="/" style={{ color: 'var(--primary-color)' }}>Home</Link> &nbsp; / &nbsp; <span>{breadcrumb}</span>
                </div>
            </div>
        </section>
    );
};

export default PageHeader;
