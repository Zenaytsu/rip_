import React from 'react';

const SongView = ({ song, editSong, formData, onInputChange, onEdit, onUpdate, onDelete }) => {
    return (
        <div className="mt-3">
            <div className="form-floating mb-3">
                <input className="form-control" value={song?.id || ''} disabled/>
                <label>ID</label>
            </div>
            <div className="form-floating mb-3">
                <input className="form-control" 
                    value={editSong ? formData.name : song?.name || ''} 
                    disabled={!editSong}
                    onChange={e => onInputChange('name', e.target.value)}/>
                <label>Название песни</label>
            </div>
            <div className="form-floating mb-3">
                <input className="form-control" 
                    value={editSong ? formData.singer : song?.singer || ''} 
                    disabled={!editSong}
                    onChange={e => onInputChange('singer', e.target.value)}/>
                <label>Исполнитель</label>
            </div>
            <div className="form-floating mb-3">
                <input className="form-control" 
                    value={editSong ? formData.length : song?.length || ''} 
                    disabled={!editSong}
                    onChange={e => onInputChange('length', e.target.value)}/>
                <label>Длина</label>
            </div>
            <div className="form-floating mb-3">
                <input className="form-control" 
                    value={editSong ? formData.album : song?.album || ''} 
                    disabled={!editSong}
                    onChange={e => onInputChange('album', e.target.value)}/>
                <label>Альбом</label>
            </div>
            
            <div className="d-flex gap-2 mt-3 mb-3">
                {!editSong ? (
                    <>
                        <button className="btn btn-warning" onClick={onEdit}>Редактировать</button>
                        <button className="btn btn-danger" onClick={onDelete}>Удалить</button>
                    </>
                ) : (
                    <button className="btn btn-success" onClick={onUpdate}>Сохранить</button>
                )}
            </div>
        </div>
    );
};

export default SongView;