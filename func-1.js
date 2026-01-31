//Loading variables
const LINKLOCALNAME = "local_link";
const flowBtn = document.getElementById("appFirst");
const dataIn = document.getElementById("dataInput");
const resetBtn = document.getElementById("resetBtn");
let beginPercent = 0.00;
let isOnFlow = false;
let isDoneLoad = false;

// General variable
let linked_data = [];
let index_num = 0

class link_list {
    constructor(data, link){
        this.data = data;
        this.link = link;
    }
}


let getLinkListByIndex = (index) => {
    let obj = linked_data[0];

    for (let i = 0; i < index; i++) {
        if (obj.link == null) validIndex = false;
        if (obj.link == null) break;
        if (obj.link != null) obj = obj.link;
    }

    return obj;
};

let isIndexLinkValid = (index) => {
    let obj = linked_data[0];
    let result = true

    for (let i = 0; i < index; i++) {
        if (obj.link == null) result = false;
        if (obj.link == null) break;
        if (obj.link != null) obj = obj.link;
    }

    return result;
}; 

let modifyLinkList = (index, data) => {
    let obj = linked_data[0];
    let result = true;

    for (let i = 0; i < index; i++) {
        if (obj.link == null) result = false;
        if (obj.link == null) break;
        if (obj.link != null) obj = obj.link;
    }

    if (result) obj.data = data;

    return result;
}; 

let newLinkList = (data) => {
    let obj = linked_data[0];

    while (obj.link != null) {
        obj = obj.link;
    }

    obj.link = new link_list(data, null);
}; 

let loadingInterval = setInterval(() => {
    if (isOnFlow && beginPercent < 1) {
        beginPercent += 0.05
        let invertPercent = 1 - beginPercent;

        flowBtn.style.background = `linear-gradient(to top, #ffffff ${beginPercent*100}%, transparent 0%)`;
        flowBtn.style.color = `rgb(${invertPercent * 255}, ${invertPercent * 255}, ${invertPercent * 255})`;
    } else if (beginPercent >= 1) {
        //flowBtn.style.display = 'none';
        dataIn.style.display = 'flex';
        let option;
        if (isDoneLoad && isIndexLinkValid(index_num+1)) index_num++;
        else if (isDoneLoad) {
            option = confirm("Agree to go back to the beginning of the list or Disagree to create a new link.");

            if (option) {
                index_num = 0;
            } else {
                newLinkList(`Link list ${index_num+1} (Modify this to save)`);
                index_num++;
            }
        }

        if (isIndexLinkValid(index_num+1)) flowBtn.innerHTML = `Index number ${index_num}.`;
        else flowBtn.innerHTML = `Last index(${index_num}).`;
        dataIn.value = getLinkListByIndex(index_num).data;
        beginPercent = 0.00;

        let invertPercent = 1 - beginPercent;
        flowBtn.style.background = `linear-gradient(to top, #ffffff ${beginPercent*100}%, transparent 0%)`;
        flowBtn.style.color = `rgb(${invertPercent * 255}, ${invertPercent * 255}, ${invertPercent * 255})`;
        isDoneLoad = true;
    }
}, 100);


// Event listeners
flowBtn.addEventListener('mouseenter', () => {
    isOnFlow = true;
});
flowBtn.addEventListener('mouseleave', () => {
    isOnFlow = false;
});
dataIn.addEventListener('input', () => {
    modifyLinkList(index_num, dataIn.value);
    localStorage.setItem(LINKLOCALNAME, JSON.stringify(linked_data[0]));
});
resetBtn.addEventListener('click', () => {
    let getlink = localStorage.getItem(LINKLOCALNAME);

    if (getlink != "") {
        localStorage.setItem(LINKLOCALNAME, "");
        window.location.reload();
    }
});
// For mobile:
flowBtn.addEventListener('touchstart', () => {
    isOnFlow = true;
});
flowBtn.addEventListener('touchend', () => {
    isOnFlow = false;
});


//Init hehe
dataIn.style.display = 'none';
dataIn.value = "";
get_storage = localStorage.getItem(LINKLOCALNAME);

resetBtn.style.display = 'none';
if (get_storage == null || get_storage == "") {
    linked_data[0] = new link_list("Initial value for the link list!", null);
    localStorage.setItem(LINKLOCALNAME, JSON.stringify(linked_data[0]));
    resetBtn.style.display = 'none';
} else {
    linked_data[0] = JSON.parse(get_storage);
    resetBtn.style.display = 'block';
    console.log(linked_data[0]);
}
