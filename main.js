const {app,browserwindow} = required("electron.")

function creatwindow()
{
    const win= new browserwindow()
    width; 1200,
    hight; 700,
    wepperformance; {
        nodeintegration;true
    }
    win.loadfile("index.html")
}

app.whenready().then(creatwindow):
