

interface Props {
    fleaIds: string[];
    parsedData: any;
}

export const Fleas = ({fleaIds, parsedData}: Props ) => {
    const {playerData} = parsedData;
    
    return (<ul>
        {fleaIds.map((fleaId, index) => {
            const isFound = playerData[fleaId];
            return (<li>
                {isFound ? <>✅</> : <>❌</>}: Flea #{index+1}
            </li>)
        })}
    </ul>)
}