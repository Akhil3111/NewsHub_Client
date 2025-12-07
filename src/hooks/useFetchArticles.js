// client/src/hooks/useFetchArticles.js
import { useState, useEffect, useCallback } from 'react';
import axiosClient from '../api/axiosClient';

const useFetchArticles = (initialNewspaper = 'All') => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedNewspaper, setSelectedNewspaper] = useState(initialNewspaper);
    
    // --- UPDATED STATIC DATA ---
    const NEWSPAPER_TABS = [
        { display: 'All', value: 'All' },
        { display: 'The Hindu', value: 'The Hindu' },
        { display: 'Times of India', value: 'TOI' },
        { display: 'Indian Express', value: 'IE' },
        { display: 'Hindustan Times', value: 'HT' },
    ];
    
    // Helper to map display name to the value needed for the API query
    const getApiValue = (display) => {
        const tab = NEWSPAPER_TABS.find(t => t.display === display);
        return tab ? tab.value : display;
    };

    const fetchArticles = useCallback(async (newPage = 1, newspaperDisplay = selectedNewspaper) => {
        setLoading(true);
        setError(null);
        
        try {
            const apiValue = getApiValue(newspaperDisplay); // Get the normalized API name
            let url = `/articles?page=${newPage}`;
            
            if (apiValue !== 'All') {
                // Use the normalized value (e.g., 'TOI') for the backend query
                url += `&newspaper=${apiValue}`; 
            }

            const response = await axiosClient.get(url);
            
            setArticles(prevArticles => 
                newPage === 1 ? response.data.articles : [...prevArticles, ...response.data.articles]
            );
            
            setPage(newPage);
            setTotalPages(response.data.totalPages);
        } catch (err) {
            setError('Failed to fetch articles. Check API connection.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [selectedNewspaper]);

    // Effect to run on initial load or when the selected newspaper changes
    useEffect(() => {
        fetchArticles(1, selectedNewspaper);
    }, [selectedNewspaper, fetchArticles]);

    const loadMore = () => {
        if (page < totalPages) {
            fetchArticles(page + 1, selectedNewspaper);
        }
    };
    
    const changeNewspaper = (paperDisplay) => {
        setSelectedNewspaper(paperDisplay);
        setArticles([]); 
        setPage(1);
    };

    return {
        articles,
        loading,
        error,
        page,
        totalPages,
        selectedNewspaper, // This holds the DISPLAY name now
        NEWSPAPER_TABS,
        loadMore,
        changeNewspaper,
    };
};

export default useFetchArticles;