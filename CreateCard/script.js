let cards = JSON.parse(localStorage.getItem("cards")) || [];

document.querySelector("button").addEventListener("click", function() {
    let title = document.querySelector("[name='cardName']").value;
    let description = document.querySelector("[name='cardDescription']").value;
    let type = document.querySelector("[name='cardStatus']").value;

    if (title === "" || description === "") {
        alert("Please fill out all fields");
        return;
    }

    let card = {
        title: title,
        description: description,
        type: type
    };

    cards.push(card);

    localStorage.setItem("cards", JSON.stringify(cards));

    alert("Card created!");

    document.querySelector("[name='cardName']").value = "";
    document.querySelector("[name='cardDescription']").value = "";
});