    console.log("Note-maker");
    let note={
        1: "This is note 1",
        2: "This is note 2",
        3: "This is note 3"
    }
    localStorage.setItem("note", JSON.stringify(note));
    localStorage.getItem("note");
    JSON.parse(localStorage.getItem("note"));
