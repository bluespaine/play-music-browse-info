require('dotenv').config();
const express = require('express');
const request = require('request');
const app = express();
const port = 3000;

// API keys - loaded from environment variables
const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

app.use(express.static('public'));
app.use(express.json());


// YOUTUBE API - 검색어 query에 대한 영상 검색 결과 리스트 리턴
app.get('/searchTrack', function(req, res) {
    const query = req.query.query;
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&videoDefinition=high&videoEmbeddable=true&key=${YOUTUBE_API_KEY}`;
    
    request.get(url, function (error, response, body) {
        if (error) throw new Error(error);
        res.send(body);
    });
});

// YOUTUBE API - 비디오 ID를 넘겨주고 해당 비디오에 대한 자세한 정보를 받는다
app.get('/getVidDetails', function(req, res) {
    const videoId = req.query.videoId;
    const url = `https://www.googleapis.com/youtube/v3/videos?part=contentDetails,id,liveStreamingDetails,localizations,player,recordingDetails,snippet,statistics,status,topicDetails&id=${videoId}&key=${YOUTUBE_API_KEY}`;
    
    request.get(url, function (error, response, body) {
        if (error) throw new Error(error);
        res.send(body);
    });
});

// YOUTUBE API - 검색어 query를 넘겨주고 검색결과에 해당하는 플레이리스트들을 받는다
app.get('/searchPlaylists', function(req, res) {
    const query = req.query.query;
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&maxResults=10&type=playlist&key=${YOUTUBE_API_KEY}`;
    //const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&videoDefinition=high&key=${YOUTUBE_API_KEY}`;
    
    request.get(url, function (error, response, body) {
        if (error) throw new Error(error);
        res.send(body);
    });
});

// YOUTUBE API - 플레이리스트ID를 넘겨주고 해당 플레이리스트에 안에 있는 모든 동영상의 리스트를 받는다
app.get('/getPlaylistItems', function(req, res) {
    const playlistId = req.query.playlistId;
    // const channelTitle = req.query.channelTitle;
    // const albumTitle = req.query.albumTitle;
    //const albumTitle = encodeURIComponent('Rubber Soul');

    const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails,id,snippet,status&playlistId=${playlistId}&maxResults=50&key=${YOUTUBE_API_KEY}`;
    //const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=plchannelId=${channelID}&key=${YOUTUBE_API_KEY}`;

    request.get(url, function (error, response, body) {
        if (error) throw new Error(error);
        res.send(body);
    });
});


///////////////////below are MusicBrainz API requests////////////////////////

// MUSICBRAINZ API - 사용자가 입력한 아티스트명을 넘겨주고, 해당 아티스트명을 포함한 유사한 이름의 아티스트명들을 모두 포함한 리스트를 받는다
app.get('/searchArtist', function(req, res) {
    var artist_name = req.query.artistName;

    var options = {
        'method': 'GET',
        'url': `http://musicbrainz.org/ws/2/artist/?&query=artist:%22${encodeURI(artist_name)}%22%20OR%20alias:%22${encodeURI(artist_name)}%22&fmt=json`,
        'headers': {
          'User-Agent': 'MyAwesomeTagger/1.2.0 ( me@example.com )'
        }
    };

    request(options, function (error, response) {
        if (error) throw new Error(error);

        res.send(response.body);
      });   
});

// MUSICBRAINZ API - 트랙명과 아티스트명의 리스트를 넘겨주고, 해당하는 녹음곡(recording)들의 리스트를 받는다
app.get('/searchRecording', function(req, res) {
    var artistNameSequence = req.query.artistNameSequence;

    var track_title = req.query.trackTitle;

    var options = {
        'method': 'GET',
        'url': `http://musicbrainz.org/ws/2/recording/?query=recording:"${encodeURIComponent(track_title)}"%20AND%20artist:(${encodeURIComponent(artistNameSequence)})%20AND%20status:official&fmt=json&limit=100`,
        'headers': {
          'User-Agent': 'MyAwesomeTagger/1.2.0 ( me@example.com )'
        }
    };

    request(options, function(error, response) {
        if(error) throw new Error(error);
        res.send(response.body);
    });
});

// MUSICBRAINZ API - 특정 한 곡의 ID를 넘겨주고, 해당 녹음곡에 대한 자세한 정보들을 받는다
app.get('/fetchRecordingDetails', function(req, res) {
    var recordingID = req.query.recordingID;

    var options = {
        'method': 'GET',
        'url': `http://musicbrainz.org/ws/2/recording/${recordingID}?inc=artists+releases+release-groups+isrcs+url-rels+discids+media+artist-credits+annotation+tags+ratings+genres+area-rels+artist-rels+event-rels+instrument-rels+label-rels+place-rels+recording-rels+release-rels+release-group-rels+series-rels+work-rels&fmt=json`,
        'headers': {
          'User-Agent': 'MyAwesomeTagger/1.2.0 ( me@example.com )'
        }
    };

    request(options, function(error, response) {
        if(error) throw new Error(error);
        res.send(response.body);
    });
});

// MUSICBRAINZ API - 앞전의 녹음곡(recording)의, "원작 관점의" 원곡('work':편곡,패러디,커버 등이 아닌 한 '작품'의 개념)에 대한 자세한 정보를 받는다
app.get('/fetchWorkDetails', function(req, res) {
    var relatedWorkID = req.query.relatedWorkID;

    var options = {
        'method': 'GET',
        'url': `http://musicbrainz.org/ws/2/work/${relatedWorkID}?inc=artist-credits+annotation+tags+ratings+genres+area-rels+artist-rels+event-rels+instrument-rels+label-rels+place-rels+recording-rels+release-rels+release-group-rels+series-rels+url-rels+work-rels&fmt=json`,
        'headers': {
          'User-Agent': 'MyAwesomeTagger/1.2.0 ( me@example.com )'
        }
    };

    console.log(options.url);

    request(options, function(error, response) {
        if(error) throw new Error(error);
        res.send(response.body);
    });
});

// MUSICBRAINZ API - 아티스트명 리스트와 앨범제목을 넘겨주고, 검색된 발매그룹(발매단위의 모음)들의 리스트를 받는다
app.get('/searchAlbum', function(req, res) {
    var artistNameSequence = req.query.artistNameSequence;

    var album_title = req.query.albumTitle;
    
    var options = {
        'method': 'GET',
        'url': `http://musicbrainz.org/ws/2/release-group/?query=releasegroup:"${encodeURIComponent(album_title)}"%20AND%20artist:(${encodeURIComponent(artistNameSequence)})%20AND%20status:official%20AND%20primarytype:album&fmt=json&limit=40`,
        'headers': {
          'User-Agent': 'MyAwesomeTagger/1.2.0 ( me@example.com )'
        }
    };

    request(options, function(error, response) {
        if(error) throw new Error(error);
        res.send(response.body);
    });
});

// MUSICBRAINZ API - 앞에서 받은 발매그룹ID를 넘겨주고, 해당 발매그룹에 속한 개별 Release(발매반)들의 리스트를 받는다
app.get('/getPrimaryRelease', function(req, res) {
    var releaseGroupMbid = req.query.releaseGroupMbid;

    var options = {
        'method': 'GET',
        'url': `https://musicbrainz.org/ws/2/release-group/${encodeURI(releaseGroupMbid)}?inc=releases+genres+url-rels&fmt=json`,
        'headers': {
          'User-Agent': 'MyAwesomeTagger/1.2.0 ( me@example.com )'
        }
    };

    request(options, function(error, response) {
        if(error) throw new Error(error);
        res.send(response.body);
    });
});

// MUSICBRAINZ API - 특정한 하나의 release(발매반) ID를 넘겨주고, 해당 release의 자세한 정보를 받는다
app.get('/fetchReleaseDetails', function(req, res) {
    var releaseMbid = req.query.releaseMbid;

    var options = {
        'method': 'GET',
        'url': `https://musicbrainz.org/ws/2/release/${encodeURI(releaseMbid)}?inc=artists+labels+recordings&fmt=json`,
        'headers': {
          'User-Agent': 'MyAwesomeTagger/1.2.0 ( me@example.com )'
        }
    };

    request(options, function(error, response) {
        if(error) throw new Error(error);
        res.send(response.body);
    });
});


///////////////////above are MusicBrainz API requests////////////////////////

// Wikidata REST API - MusicBrainz DB에서 찾아낸 특정 앨범의 wikidata 코드를 넘겨주고, 자세한 wikidata 정보를 받는다. 해당정보 중 앨범의 위키피디아 문서 URL을 추출할 수 있다
app.get('/fetchWikipediaURL', function(req, res) {
    var wikidataID = req.query.wikidataID;

    var options = {
      'method': 'GET',
      'url': `https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=sitelinks/urls&ids=${wikidataID}&sitefilter=enwiki`,
      'headers': {
        //'Cookie': ''
      }
    };

    request(options, function (error, response) {
        if (error) throw new Error(error);
        res.send(response.body);
    });

});

// MediaWiki Action API - wikidata에서 찾은 위키피디아 '문서제목'을 넘겨주고, 해당 위키피디아 문서 텍스트를 받는다
app.get('/fetchWikipediaArticleIntro', function(req, res) {
    var article_title = req.query.articleTitle;

    var options = {
      'method': 'GET',
      'url': `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&format=json&titles=${encodeURI(article_title)}`,
      'headers': {
        //'Cookie': ''
      }
    };

    request(options, function (error, response) {
      if (error) throw new Error(error);
      res.send(response.body);
    });

});

// lyrics.ovh API - 트랙제목과 아티스트명을 넘겨주고, 해당 곡의 전체 가사를 받는다
app.get('/getLyrics', function(req, res) {
    const song = req.query.song;
    const artist = req.query.artist;
    const url = `https://api.lyrics.ovh/v1/${encodeURIComponent(artist)}/${encodeURIComponent(song)}`;
    
    const options = {
        method: 'GET',
        url: url,
    };
    
    request.get(options, function (error, response, body) {
        if (error) {
            res.status(500).json({ error: 'Failed to fetch lyrics' });
            return;
        }
        
        // HTTP 상태 코드 체크
        if (response.statusCode !== 200) {
            res.status(response.statusCode).json({ error: 'Lyrics not found' });
            return;
        }
        
        res.send(body);
    });
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
