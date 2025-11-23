import React, { useEffect, useState, useMemo, useRef } from 'react';
import { createColumnHelper } from '@tanstack/react-table';
import { Pencil } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Table from './components/Table';
import EditModal from './components/EditModal';
import { fetchTaxes, fetchCountries, updateTax } from './services/api';
import './App.css';

import CountryFilter from './components/CountryFilter';

// Custom filter function for array inclusion
const arrIncludesSome = (row, columnId, filterValue) => {
  if (!filterValue || filterValue.length === 0) return true;
  const rowValue = row.getValue(columnId);
  return filterValue.includes(rowValue);
};

function App() {
  const [taxes, setTaxes] = useState([]);
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntity, setEditingEntity] = useState(null);
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from(".app-header", {
      y: -50,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });
  }, { scope: containerRef });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [taxesData, countriesData] = await Promise.all([
          fetchTaxes(),
          fetchCountries()
        ]);
        setTaxes(taxesData);
        setCountries(countriesData);
      } catch (error) {
        console.error('Failed to load data', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const handleEdit = (entity) => {
    setEditingEntity(entity);
    setIsModalOpen(true);
  };

  const handleSave = async (updatedEntity) => {
    try {
      // Optimistic update
      setTaxes(prev => prev.map(t => t.id === updatedEntity.id ? updatedEntity : t));
      setIsModalOpen(false);
      setEditingEntity(null);

      // API call
      await updateTax(updatedEntity.id, updatedEntity);
    } catch (error) {
      console.error('Failed to update entity', error);
      // Revert on failure (could implement revert logic here)
      alert('Failed to save changes to the server');
    }
  };

  const columnHelper = createColumnHelper();

  const columns = useMemo(() => [
    columnHelper.accessor('name', {
      header: 'Entity',
      cell: info => <span className="entity-name">{info.getValue()}</span>,
    }),
    columnHelper.accessor('gender', {
      header: 'Gender',
      cell: info => {
        const gender = info.getValue();
        const normalizedGender = gender ? gender.toLowerCase() : '';
        const className = `gender-badge ${normalizedGender === 'male' ? 'male' : normalizedGender === 'female' ? 'female' : ''}`;
        return <span className={className}>{gender}</span>;
      },
    }),
    columnHelper.accessor('requestDate', {
      header: 'Request date',
      cell: info => {
        const dateStr = info.getValue();
        if (!dateStr) return '-';
        try {
          const date = new Date(dateStr);
          return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        } catch (e) {
          return dateStr;
        }
      },
    }),
    columnHelper.accessor('country', {
      header: ({ column }) => (
        <CountryFilter column={column} countries={countries} />
      ),
      filterFn: arrIncludesSome,
      cell: info => <span className="country-text">{info.getValue()}</span>,
    }),
    columnHelper.display({
      id: 'actions',
      header: '',
      cell: props => (
        <button onClick={() => handleEdit(props.row.original)} className="edit-btn">
          <Pencil size={16} />
        </button>
      ),
    }),
  ], [countries]); // Add countries to dependency array

  return (
    <div className="app-container" ref={containerRef}>
      <div className="content-wrapper">
        <h1 className="app-header" style={{ marginBottom: '2rem', fontWeight: 'bold', fontSize: '2rem', color: '#1F2937' }}>
          Customer Management
        </h1>
        {isLoading ? (
          <div className="loading">Loading...</div>
        ) : (
          <Table data={taxes} columns={columns} />
        )}
      </div>

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialData={editingEntity}
        countries={countries}
      />
    </div>
  );
}

export default App;
