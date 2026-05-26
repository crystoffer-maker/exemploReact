import './style.css'
function List({title ,subtitlelista1}){
    return(
<section>
        <h2>seçao de listar</h2>
        <h3>lista nao ordenada</h3>
        <ul id="ul">
          <li>SIX</li>
          <li>Seven</li>
          <li>Feijao com farinha</li>
        </ul>
        <h3>
          <ol>
            <li>tu gosta de peixe?</li>
            <li>gosto!</li>
            <li>e de farinha?</li>
            <li>TU È DOIDOOOOOOOOOOOOO!!!!</li>
          </ol>
        </h3>
      </section>

    )
}
export default List