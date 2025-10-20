import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';

function App() {
    const [songs, setSongs] = useState([
        {id: 0, name: "Фарш", singer: "Кис-кис", length: 2.53, album: "Юность в стиле панк"},
        {id: 1, name: "Коле", singer: "KSB Music", length: 2.34, album: "Прессвятой попс"},
        {id: 2, name: "Знаешь ли ты", singer: "МакSим", length: 4.43, album: "ТРУДНЫЙ ВОЗРАСТ"}
    ]);
    
    const [selectedSong, setSelectedSong] = useState(null);
    const [editSong, setEditSong] = useState(null);
    const [activeView, setActiveView] = useState('all');
    const [searchId, setSearchId] = useState('');
    const [searchName, setSearchName] = useState('');
    const [allResult, setAllResult] = useState('');
    
    const [formData, setFormData] = useState({
        name: '', singer: '', length: '', album: ''
    });

    useEffect(() => {
        const savedSongs = localStorage.getItem('songs');
        if (savedSongs) {
            setSongs(JSON.parse(savedSongs));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('songs', JSON.stringify(songs));
    }, [songs]);

    const showAllSongs = () => {
        const result = songs.map(s => `ID:${s.id} Название: ${s.name} Исполнитель: ${s.singer} Длина: ${s.length} Альбом: ${s.album}`).join('\n');
        setAllResult(result);
        setActiveView('all');
    };

    const songSearchById = () => {
        const idNum = Number(searchId);
        if (!isNaN(idNum)) {
            const found = songs.find(s => s.id === idNum);
            setSelectedSong(found || null);
            setEditSong(null);
            setActiveView('details');
        }
    };

    const songSearchByName = () => {
        if (searchName.trim() !== '') {
            const found = songs.find(s => s.name.toLowerCase().includes(searchName.toLowerCase()));
            setSelectedSong(found || null);
            setEditSong(null);
            setActiveView('details');
        }
    };

    const deleteSong = () => {
        if (selectedSong) {
            setSongs(songs.filter(s => s.id !== selectedSong.id));
            setSelectedSong(null);
            setEditSong(null);
        }
    };

    const handleCreate = () => {
        if (formData.name && formData.singer && formData.length && formData.album) {
            const newId = songs.length ? Math.max(...songs.map(s => s.id)) + 1 : 0;
            const newSong = {
                ...formData, 
                id: newId, 
                length: Number(formData.length)
            };
            setSongs([...songs, newSong]);
            setSelectedSong(newSong);
            setEditSong(null);
            setFormData({name: '', singer: '', length: '', album: ''});
            setActiveView('details');
        }
    };

    const handleUpdate = () => {
        if (editSong && formData.name && formData.singer && formData.length && formData.album) {
            const updatedSong = {
                id: editSong.id,
                name: formData.name,
                singer: formData.singer,
                length: Number(formData.length),
                album: formData.album
            };
            setSongs(songs.map(s => s.id === updatedSong.id ? updatedSong : s));
            setSelectedSong(updatedSong);
            setEditSong(null);
        }
    };

    const handleEdit = () => {
        if (selectedSong) {
            setEditSong(selectedSong);
            setFormData({
                name: selectedSong.name,
                singer: selectedSong.singer,
                length: selectedSong.length.toString(),
                album: selectedSong.album
            });
        }
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({...prev, [field]: value}));
    };

    useEffect(() => {
        if (editSong) {
            setFormData({
                name: editSong.name,
                singer: editSong.singer,
                length: editSong.length.toString(),
                album: editSong.album
            });
        }
    }, [editSong]);

    return (
        <div className="d-flex mx-auto col-11">
            <div className="col-3 mx-auto border mt-5 rounded-2 bg-body-tertiary shadow text-center">
                <h4 className="mt-3">Выберите действие</h4>
                <div className="d-grid gap-2 col-6 mt-4 mx-auto mb-4">
                    <button className="btn btn-primary" onClick={showAllSongs}>Показать все песни</button>
                    <button className="btn btn-primary" onClick={() => setActiveView('searchName')}>Найти песню по названию</button>
                    <button className="btn btn-primary" onClick={() => setActiveView('searchId')}>Найти песню по id</button>
                    <button className="btn btn-success" onClick={() => {setActiveView('create'); setFormData({name: '', singer: '', length: '', album: ''});}}>Добавить песню</button>
                </div>
            </div>
            
            <div className="col-9 border mt-5 rounded-2 bg-body-tertiary shadow">
                <div className="col-11 mx-auto">
                    {activeView === 'all' && (
                        <div className="form-floating mt-3">
                            <textarea className="form-control" value={allResult} readOnly disabled style={{height: '100px'}}></textarea>
                            <label>Все песни</label>
                        </div>
                    )}

                    {activeView === 'searchId' && (
                        <div className="mt-3">
                            <div className="form-floating mb-3">
                                <input className="form-control" value={searchId} onChange={e => setSearchId(e.target.value)} placeholder="Введите ID"/>
                                <label>ID песни</label>
                            </div>
                            <button className="btn btn-primary" onClick={songSearchById}>Найти</button>
                        </div>
                    )}

                    {activeView === 'searchName' && (
                        <div className="mt-3">
                            <div className="form-floating mb-3">
                                <input className="form-control" value={searchName} onChange={e => setSearchName(e.target.value)} placeholder="Введите название"/>
                                <label>Название песни</label>
                            </div>
                            <button className="btn btn-primary" onClick={songSearchByName}>Найти</button>
                        </div>
                    )}

                    {(activeView === 'details') && (
                        <div className="mt-3">
                            <div className="form-floating mb-3">
                                <input className="form-control" value={selectedSong?.id || ''} disabled/>
                                <label>ID</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input className="form-control" 
                                    value={editSong ? formData.name : selectedSong?.name || ''} 
                                    disabled={!editSong}
                                    onChange={e => handleInputChange('name', e.target.value)}/>
                                <label>Название песни</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input className="form-control" 
                                    value={editSong ? formData.singer : selectedSong?.singer || ''} 
                                    disabled={!editSong}
                                    onChange={e => handleInputChange('singer', e.target.value)}/>
                                <label>Исполнитель</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input className="form-control" 
                                    value={editSong ? formData.length : selectedSong?.length || ''} 
                                    disabled={!editSong}
                                    onChange={e => handleInputChange('length', e.target.value)}/>
                                <label>Длина</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input className="form-control" 
                                    value={editSong ? formData.album : selectedSong?.album || ''} 
                                    disabled={!editSong}
                                    onChange={e => handleInputChange('album', e.target.value)}/>
                                <label>Альбом</label>
                            </div>
                            
                            <div className="d-flex gap-2 mt-3 mb-3">
                                {!editSong ? (
                                    <>
                                        <button className="btn btn-warning" onClick={handleEdit}>Редактировать</button>
                                        <button className="btn btn-danger" onClick={deleteSong}>Удалить</button>
                                    </>
                                ) : (
                                    <button className="btn btn-success" onClick={handleUpdate}>Сохранить</button>
                                )}
                            </div>
                        </div>
                    )}

                    {(activeView === 'create') && (
                        <div className="mt-3">
                            <div className="form-floating mb-3" style={{display: activeView === 'create' ? 'none' : 'block'}}>
                                <input className="form-control" value={selectedSong?.id || ''} disabled/>
                                <label>ID</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input className="form-control" value={formData.name} onChange={e => handleInputChange('name', e.target.value)}/>
                                <label>Название песни</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input className="form-control" value={formData.singer} onChange={e => handleInputChange('singer', e.target.value)}/>
                                <label>Исполнитель</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input className="form-control" value={formData.length} onChange={e => handleInputChange('length', e.target.value)}/>
                                <label>Длина</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input className="form-control" value={formData.album} onChange={e => handleInputChange('album', e.target.value)}/>
                                <label>Альбом</label>
                            </div>

                            <div className="gap-2 mt-3 mb-3" style={{display: activeView === 'create' ? 'block' : 'none'}}>
                                <button className="btn btn-success" onClick={handleCreate}>Сохранить</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);