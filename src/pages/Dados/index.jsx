import Style from './dados.module.css'

export const Dados = () =>{

    return(

        <div className={Style.Dados}>
            <ul>
                <li>Idade: 32</li>
                <li>Endereço: Rua Manoel de Freitas Silva, 199, Mangabeira 8</li>
                <li>Telefone: (83) 98635-4962</li>
            </ul>
        </div>
    )
}