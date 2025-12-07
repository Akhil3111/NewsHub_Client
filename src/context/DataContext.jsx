import React, { createContext, useState } from 'react';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [articles, setArticles] = useState([]);
    const [filters, setFilters] = useState({ newspaper: '', category: '' });

    return (
        <DataContext.Provider value={{ articles, setArticles, filters, setFilters }}>
            {children}
        </DataContext.Provider>
    );
};
