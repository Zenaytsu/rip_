import React, {useEffect, useState} from 'react';
import axios from "axios";

function getItem(name, key, singer, length, album) {
  return {
    key,
    name,
    singer,
    length,
    album,
  };
}

function App() {
  const [songs, setSongs] = useState([]);
  const [songID, setSongID] = useState('');
  const [songName, setSongName] = useState('');
  const [SongDataID, setSongDataID] = useState(null)
  const [SongDataName, setSongDataName] = useState(null)
  const [activeView, setActiveView] = useState('all');
  const [allSongsResult, setAllSongsResult] = useState('');
  const [editSong, setEditSong] = useState(null);
  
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
    axios.get('http://localhost:8000/song').then(r => {
      const songsResponse = r.data;
      const menuItems = [
        getItem('g1', null,
          songsResponse.map(c => {
            return {name: c.name, key: c.id, singer: c.singer, length: c.length, album: c.album}
          }),
          'group'
        )
      ]

      
      setSongs(menuItems);
      
      const result = songsResponse.map(s => `ID:${s.id} Название: ${s.name} Исполнитель: ${s.singer} Длина: ${s.length} Альбом: ${s.album}`).join('\n');
      setAllSongsResult(result);
    })
    .catch(error => {
      handleApiError(error);
    })
  }

  const fetchSongID = () => {
    axios.get(`http://localhost:8000/song/id/${songID}`).then(r => {
      setSongDataID(r.data)
      setEditSong(null);
      setActiveView('details');
    })
    .catch(error => {
      handleApiError(error);
    })
  }

  const fetchSongName = () => {
    axios.get(`http://localhost:8000/song/name/${songName}`).then(r => {
      setSongDataName(r.data)
      setEditSong(null);
      setActiveView('details');
    })
    .catch(error => {
      handleApiError(error);
    })
  }

  const deleteSong = () => {
    if (selectedSong) {
      axios.delete(`http://localhost:8000/song/${selectedSong.id}`).then(() => {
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

      axios.post('http://localhost:8000/song', formDataToSend).then(r => {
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

      axios.patch(`http://localhost:8000/song/${editSong.id}`, updateData).then(r => {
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
    fetchSongs()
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

  const selectedSong = SongDataID || SongDataName;

  return(
    <div className="d-flex mx-auto col-11">
      <div className="col-3 mx-auto border mt-5 rounded-2 bg-body-tertiary shadow text-center">
        <h4 className="mt-3">Выберете действие</h4>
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
              <textarea className="form-control" value={allSongsResult} readOnly disabled style={{height: '200px'}}></textarea>
              <label>Все песни</label>
            </div>
          )}

          {activeView === 'searchId' && (
            <div className="mt-3">
              <div className="form-floating mb-3">
                <input className="form-control" value={songID} onChange={e => setSongID(e.target.value)} placeholder="Введите ID"/>
                <label>ID песни</label>
              </div>
              <button className="btn btn-primary" onClick={fetchSongID}>Найти</button>
            </div>
          )}

          {activeView === 'searchName' && (
            <div className="mt-3">
              <div className="form-floating mb-3">
                <input className="form-control" value={songName} onChange={e => setSongName(e.target.value)} placeholder="Введите название"/>
                <label>Название песни</label>
              </div>
              <button className="btn btn-primary" onClick={fetchSongName}>Найти</button>
            </div>
          )}

          {(activeView === 'details' && selectedSong) && (
            <div className="mt-3">
              <div className="form-floating mb-3">
                <input className="form-control" value={selectedSong.id || ''} disabled/>
                <label>ID</label>
              </div>
              <div className="form-floating mb-3">
                <input className="form-control" 
                  value={editSong ? formData.name : selectedSong.name || ''} 
                  disabled={!editSong}
                  onChange={e => handleInputChange('name', e.target.value)}/>
                <label>Название песни</label>
              </div>
              <div className="form-floating mb-3">
                <input className="form-control" 
                  value={editSong ? formData.singer : selectedSong.singer || ''} 
                  disabled={!editSong}
                  onChange={e => handleInputChange('singer', e.target.value)}/>
                <label>Исполнитель</label>
              </div>
              <div className="form-floating mb-3">
                <input className="form-control" 
                  value={editSong ? formData.length : selectedSong.length || ''} 
                  disabled={!editSong}
                  onChange={e => handleInputChange('length', e.target.value)}/>
                <label>Длина</label>
              </div>
              <div className="form-floating mb-3">
                <input className="form-control" 
                  value={editSong ? formData.album : selectedSong.album || ''} 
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
              <div className="form-floating mb-3" style={{display: 'none'}}>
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

              <div className="gap-2 mt-3 mb-3">
                <button className="btn btn-success" onClick={handleCreate}>Сохранить</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;