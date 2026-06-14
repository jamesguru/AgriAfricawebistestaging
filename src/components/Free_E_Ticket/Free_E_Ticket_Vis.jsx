import { GreenButton } from "../Buttons/Buttons";
import { RouteSelect } from '@/utils';

const Free_Ticket_Visitor = function () {
    return (
        <GreenButton
            onClick={
                () => {
                    window.location.href = RouteSelect.visitor.register
                }
            }
            type="button"
            className="py-3 px-5 w-full  text-center"
        >
            Register
        </GreenButton>
    )
}
const Free_Ticket_Exhibitor = function () {
    return (
        <GreenButton
            onClick={
                () => {
                    window.location.href = RouteSelect.exhibitors.register
                }
            }
            type="button"
            className="py-3 px-5 w-full text-center"
        >
            Book A Stand
        </GreenButton>
    )
}

export { Free_Ticket_Visitor, Free_Ticket_Exhibitor };