document.getElementById('searchButton').onclick = function() {
  document.getElementById('searchBarContainer').style.display = 'block';
  document.getElementById('searchInput').focus(); // Optionally focus the input
};

document.getElementById('closeSearch').onclick = function() {
  document.getElementById('searchBarContainer').style.display = 'none';
  document.getElementById('searchInput').value = ''; // Optionally clear the input
};