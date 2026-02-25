import React from 'react';
import './ContentLayout.css';

// Define the props for the ContentLayout component, allowing for optional title, text content, a graph component, and any additional children elements
interface ContentLayoutProps {
  children?: React.ReactNode;
  title?: string;
  textContent?: string;
  graphComponent?: React.ReactNode;
}

// ContentLayout component that structures the content area of the application, displaying a title, text content, and an optional graph component side by side
const ContentLayout: React.FC<ContentLayoutProps> = ({
  children,
  title,
  textContent,
  graphComponent,
}) => {
  return (
    // Render the content layout with a text section for the title and text content, and a graph section for visualizations, using CSS for styling and layout
    <div className="content-layout">
      <div className="text-section">
        {title && <h2>{title}</h2>}
        {textContent && <p>{textContent}</p>}
        {children}
      </div>
      {graphComponent && (
        <div className="graph-section">
          {graphComponent}
        </div>
      )}
    </div>
  );
};

export default ContentLayout;
