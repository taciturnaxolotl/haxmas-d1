import Image from "next/image";

type JollyOrpheusClickProps = {
    onClick: () => void;
};

export default function JollyOrpheusClick({ onClick }: JollyOrpheusClickProps) {
    return (
        <button onClick={onClick} className="transition-transform hover:scale-105 active:scale-95">
            <Image src="/jollyorph.png" width={512} height={512} alt="Jolly Orpheus"/>
        </button>
    )
}
