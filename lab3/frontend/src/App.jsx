import React, {useEffect, useState} from 'react';
import axios from 'axios';

function App() {
    const [songs, setSongs] = useState([]);
    const [selectedSong, setSelectedSong] = useState(null);
    const [editSong, setEditSong] = useState(null);
    const [activeView, setActiveView] = useState('all');
    const [searchId, setSearchId] = useState('');
    const [searchName, setSearchName] = useState('');
    const [allResult, setAllResult] = useState('');
    
    const [formData, setFormData] = useState({
        name: '', singer: '', length: '', album: ''
    });

    const handleApiError = (error) => {
        if (error.response && error.response.status === 422) {
            alert('Ошибка 422, проверьте корректность введённых данных');
        } 
        else if (error.response && error.response.status === 404) {
            alert('Ошибка 404, по вашему запросу ничего не найдено');
        } else {
            console.log('Ошибка:', error);
            alert('Произошла ошибка');
        }
    }

    const fetchSongs = () => {
        axios.get('/api/song').then(r => {
            const songsData = r.data;
            setSongs(songsData);
            const result = songsData.map(s => `ID:${s.id} Название: ${s.name} Исполнитель: ${s.singer} Длина: ${s.length} Альбом: ${s.album}`).join('\n');
            setAllResult(result);
        })
        .catch(error => {
            handleApiError(error);
        })
    };

    const songSearchById = () => {
        const idNum = Number(searchId);
        if (!isNaN(idNum)) {
            axios.get(`/api/song/id/${idNum}`).then(r => {
                setSelectedSong(r.data);
                setEditSong(null);
                setActiveView('details');
            })
            .catch(error => {
                handleApiError(error);
            })
        }
    };

    const songSearchByName = () => {
        if (searchName.trim() !== '') {
            axios.get(`/api/song/name/${searchName}`).then(r => {
                setSelectedSong(r.data);
                setEditSong(null);
                setActiveView('details');
            })
            .catch(error => {
                handleApiError(error);
            })
        }
    };

    const deleteSong = () => {
        if (selectedSong) {
            axios.delete(`/api/song/${selectedSong.id}`).then(() => {
                alert(`Песня "${selectedSong.name}" успешно удалена!`);
                fetchSongs();
                setSelectedSong(null);
                setEditSong(null);
                setActiveView('all');
            })
            .catch(error => {
                handleApiError(error);
            })
        }
    };

    const handleCreate = () => {
        if (formData.name && formData.singer && formData.length && formData.album) {
            const formDataToSend = new FormData();
            formDataToSend.append('name', formData.name);
            formDataToSend.append('singer', formData.singer);
            formDataToSend.append('length', formData.length);
            formDataToSend.append('album', formData.album);

            axios.post('/api/song', formDataToSend).then(r => {
                alert(`Песня "${formData.name}" успешно добавлена!`);
                fetchSongs();
                setFormData({name: '', singer: '', length: '', album: ''});
                setActiveView('all');
            })
            .catch(error => {
                handleApiError(error);
            })
        }
    };

    const handleUpdate = () => {
        if (editSong && formData.name && formData.singer && formData.length && formData.album) {
            const updateData = {
                name: formData.name,
                singer: formData.singer,
                length: Number(formData.length),
                album: formData.album
            };

            axios.patch(`/api/song/${editSong.id}`, updateData).then(r => {
                alert(`Песня "${formData.name}" успешно обновлена!`);
                fetchSongs();
                setSelectedSong(r.data);
                setEditSong(null);
            })
            .catch(error => {
                handleApiError(error);
            })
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
        fetchSongs();
    }, []);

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

    const showAllSongs = () => {
        setActiveView('all');
    };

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

export default App;