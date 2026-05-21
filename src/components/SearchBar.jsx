import { useState } from "react";

export function SearchBar({ onSearch }) {
    const [cityInput, setCityInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (cityInput.trim() !== ''){
            onSearch(cityInput);
        }
    };

    return (
        <form className="search-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Digite o nome de uma cidade... (Ex: Londres)"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                className="search-input"
            />
            <button type="submit" className="search-button">
                Buscar Clima
            </button>
        </form>
    );
}