import MenuFuncionario from '../MenuFuncionario/MenuFuncionario'

const ListarProduto = () => {
     
    const arrayProdutos = [
        {
            id: 1,
            nome: "Pizza de tralalero tra la la",
            precoVenda: 54.90,
            descricao: "Pizza de tralalero tra la la com suco de ma din din dun e banani chimpazini sem casca ",
            
        },
        {
        
            id: 2,
            nome: "Pizza de  abacaxi",
            precoVenda: 37.90,
            descricao: "Pizza de abacaxi com queijo"
        
        },
        {

        
            id: 2,
            nome: "Pizza de frango com catupiry",
            precoVenda: 78.90,
            descricao: "Pizza de frango com catupiry e calabresa"
        
        }
           
        


    
    
    ]
    return (
            
        <div className='container'>
        <MenuFuncionario/>
       <p>Lista de produtos</p> 
        </div>

    )
}
export default ListarProduto