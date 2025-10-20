import React from 'react';

const SongList = ({ songs, onEditSong, onViewSong, onDeleteSong }) => {
    return (
        <div className="mt-3">
            <h2>Список песен</h2>
            {songs.map(song => (
                <div key={song.id} className="card mb-3">
                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-8">
                                <h5 className="card-title">{song.name}</h5>
                                <p className="card-text mb-1">
                                    <strong>Исполнитель:</strong> {song.singer}
                                </p>
                                <p className="card-text mb-1">
                                    <strong>Длина:</strong> {song.length}
                                </p>
                                <p className="card-text">
                                    <strong>Альбом:</strong> {song.album}
                                </p>
                                <small className="text-muted">ID: {song.id}</small>
                            </div>
                            <div className="col-md-4 text-end">
                                <button 
                                    className="btn btn-outline-primary btn-sm me-2"
                                    onClick={() => onViewSong(song)}
                                >
                                    Просмотреть
                                </button>
                                <button 
                                    className="btn btn-outline-warning btn-sm me-2"
                                    onClick={() => onEditSong(song)}
                                >
                                    Редактировать
                                </button>
                                <button 
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => onDeleteSong(song.id)}
                                >
                                    Удалить
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SongList;