import React, { useState, useEffect, useRef } from 'react';
import { Filter } from 'lucide-react';
import './CountryFilter.css';

const CountryFilter = ({ column, countries }) => {
    const [isOpen, setIsOpen] = useState(false);
    const filterValue = column.getFilterValue() || [];
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleCheckboxChange = (countryName) => {
        const newFilterValue = filterValue.includes(countryName)
            ? filterValue.filter(c => c !== countryName)
            : [...filterValue, countryName];

        column.setFilterValue(newFilterValue.length ? newFilterValue : undefined);
    };

    return (
        <div className="filter-container" ref={dropdownRef}>
            <div className="filter-header" onClick={() => setIsOpen(!isOpen)}>
                <span>Country</span>
                <Filter size={14} className={`filter-icon ${filterValue.length > 0 ? 'active' : ''}`} />
            </div>

            {isOpen && (
                <div className="filter-dropdown">
                    {countries.map(country => (
                        <div key={country.id} className="filter-option">
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    checked={filterValue.includes(country.name)}
                                    onChange={() => handleCheckboxChange(country.name)}
                                />
                                <span className="checkbox-text">{country.name}</span>
                            </label>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CountryFilter;
