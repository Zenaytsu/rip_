import React from 'react';

const SongForm = ({ formData, onInputChange, onCreate }) => {
    return (
        <div className="mt-3">
            <h2>Добавление новой песни</h2>
            <div className="form-floating mb-3">
                <input className="form-control" 
                    value={formData.name} 
                    onChange={e => onInputChange('name', e.target.value)}
                    placeholder="Введите название"/>
                <label>Название песни</label>
            </div>
            <div className="form-floating mb-3">
                <input className="form-control" 
                    value={formData.singer} 
                    onChange={e => onInputChange('singer', e.target.value)}
                    placeholder="Введите исполнителя"/>
                <label>Исполнитель</label>
            </div>
            <div className="form-floating mb-3">
                <input className="form-control" 
                    value={formData.length} 
                    onChange={e => onInputChange('length', e.target.value)}
                    placeholder="Введите длину"/>
                <label>Длина</label>
            </div>
            <div className="form-floating mb-3">
                <input className="form-control" 
                    value={formData.album} 
                    onChange={e => onInputChange('album', e.target.value)}
                    placeholder="Введите альбом"/>
                <label>Альбом</label>
            </div>

            <div className="gap-2 mt-3 mb-3">
                <button className="btn btn-success" onClick={onCreate}>Сохранить</button>
            </div>
        </div>
    );
};

export default SongForm;