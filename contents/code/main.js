workspace.windowActivated.connect(function(window) {
    var rClass = "";
    var rName = "";
    
    if (window) {
        rClass = (window.resourceClass || "").toLowerCase();
        rName = (window.resourceName || "").toLowerCase();
    }
    
    console.log("VLC Script - Active Window: Class=" + rClass + ", Name=" + rName);

    if (rClass.indexOf("vlc") !== -1 || rName.indexOf("vlc") !== -1) {
        console.log("VLC Script - Play");
        callDBus("org.mpris.MediaPlayer2.vlc", "/org/mpris/MediaPlayer2", "org.mpris.MediaPlayer2.Player", "Play");
    } else {
        console.log("VLC Script - Pause");
        callDBus("org.mpris.MediaPlayer2.vlc", "/org/mpris/MediaPlayer2", "org.mpris.MediaPlayer2.Player", "Pause");
    }
});
