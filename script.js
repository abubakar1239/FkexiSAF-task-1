let numbers = [];

  function showPopup(message) {
    document.getElementById("popupMessage").innerText = message;
    document.getElementById("popup").style.display = "flex";
  }

  function closePopup() {
    document.getElementById("popup").style.display = "none";
  }

  function toggleDarkMode() {
    document.body.classList.toggle("dark");
  }

  function getInputArray() {
    let input = document.getElementById("arrayInput").value.trim();

    if (input === "") {
      showPopup("⚠ Please enter an array of numbers first!");
      return false;
    }

    numbers = input.split(",").map(Number);
    return true;
  }

  function showArray() {
    if (!getInputArray()) return;
    output("Array: " + numbers.join(", "));
  }

  function useMap() {
    if (!getInputArray()) return;
    let result = numbers.map(n => n * 2);
    output("Map (×2): " + result.join(", "));
  }

  function useFilter() {
    if (!getInputArray()) return;
    let result = numbers.filter(n => n > 20);
    output("Filter (>20): " + result.join(", "));
  }

  function useReduce() {
    if (!getInputArray()) return;
    let result = numbers.reduce((total, n) => total + n, 0);
    output("Reduce (Sum): " + result);
  }

  function usePush() {
    if (!getInputArray()) return;
    numbers.push(100);
    output("After Push: " + numbers.join(", "));
  }

  function usePop() {
    if (!getInputArray()) return;
    numbers.pop();
    output("After Pop: " + numbers.join(", "));
  }

  function useSlice() {
    if (!getInputArray()) return;
    let result = numbers.slice(1, 3);
    output("Slice (1,3): " + result.join(", "));
  }

  function useSplice() {
    if (!getInputArray()) return;
    numbers.splice(1, 1, 999);
    output("Splice (replace index 1 with 999): " + numbers.join(", "));
  }

  function output(msg) {
    document.getElementById("output").innerHTML = msg;
  }

