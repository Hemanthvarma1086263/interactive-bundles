// Toggle expand/collapse on click — only one box open at once
function expandBox(idx) {
  var boxes = document.getElementsByClassName("option-box");
  var isActive = boxes[idx].classList.contains("active");

  for (var i = 0; i < boxes.length; i++) {
    boxes[i].classList.remove("active");
  }

  if (!isActive) {
    boxes[idx].classList.add("active");
  }
}
