import Prism from 'prismjs';
import 'font-awesome/scss/font-awesome.scss'
import './css/style.scss';

require.context('./images', true, /\.(png|jpe?g|svg|gif)$/);

document.getElementById('revealexpress').addEventListener('loaded', function(event) {

  Prism.highlightAll();

});
