import { useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import { BsCardText } from "react-icons/bs";
import { MdOutlinePayments } from "react-icons/md";
import { FaSackDollar } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
import { HiPencilAlt } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { formatDate } from "../utils/formatDate";
import { createAvatarDataUri } from "../utils/avatar";
import toast from "react-hot-toast";
import { useMutation } from "@apollo/client/react";
import { DELETE_TRANSACTION } from "../graphql/mutations/transaction.mutation";

const categoryColorMap = {
	saving: "from-green-700 to-green-400",
	expense: "from-pink-800 to-pink-600",
	investment: "from-blue-700 to-blue-400",
	// Add more categories and corresponding color classes as needed
};

const Card = ({ transaction, authUser }) => {
	let { category, amount, location, date, paymentType, description } = transaction;
	const cardClass = categoryColorMap[category];
	const navigate = useNavigate();
	const [deleteTransaction, { loading }] = useMutation(DELETE_TRANSACTION, {
		refetchQueries: ["GetTransactions", "GetTransactionStatistics"],
	});
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [isEditOpen, setIsEditOpen] = useState(false);

	// Capitalize the first letter of the description
	description = description[0]?.toUpperCase() + description.slice(1);
	category = category[0]?.toUpperCase() + category.slice(1);
	paymentType = paymentType[0]?.toUpperCase() + paymentType.slice(1);

	const formattedDate = formatDate(date);
	const displayName = authUser?.name || authUser?.username || "User";
	const fallbackAvatar = createAvatarDataUri(displayName);
	const avatarSrc = authUser?.profilePicture?.trim() ? authUser.profilePicture : fallbackAvatar;

	const handleDelete = async () => {
		try {
			await deleteTransaction({ variables: { transactionId: transaction._id } });
			toast.success("Transaction deleted successfully");
			setIsDeleteOpen(false);
		} catch (error) {
			console.error("Error deleting transaction:", error);
			toast.error(error.message);
		}
	};

	const cancelDelete = () => {
		setIsDeleteOpen(false);
	};

	const confirmEdit = () => {
		setIsEditOpen(false);
		navigate(`/transaction/${transaction._id}`);
	};

	const cancelEdit = () => {
		setIsEditOpen(false);
	};

	return (
		<div className={`rounded-md p-4 bg-gradient-to-br ${cardClass}`}>
			<div className='flex flex-col gap-3'>
				<div className='flex flex-row items-center justify-between'>
					<h2 className='text-lg font-bold text-white'>{category}</h2>
					<div className='flex items-center gap-2'>
						{!loading && (
							<FaTrash className={"cursor-pointer"} onClick={() => setIsDeleteOpen(true)} />
						)}
						{loading && <div className='w-6 h-6 border-t-2 border-b-2  rounded-full animate-spin'></div>}
						<button type='button' onClick={() => setIsEditOpen(true)}>
							<HiPencilAlt className='cursor-pointer' size={20} />
						</button>
					</div>
				</div>
				<p className='text-white flex items-center gap-1'>
					<BsCardText />
					Description: {description}
				</p>
				<p className='text-white flex items-center gap-1'>
					<MdOutlinePayments />
					Payment Type: {paymentType}
				</p>
				<p className='text-white flex items-center gap-1'>
					<FaSackDollar />
					Amount: ${amount}
				</p>
				<p className='text-white flex items-center gap-1'>
					<FaLocationDot />
					Location: {location || "N/A"}
				</p>
				<div className='flex justify-between items-center'>
					<p className='text-xs text-black font-bold'>{formattedDate}</p>
					<img
						src={avatarSrc}
						className='h-8 w-8 border rounded-full'
						alt={`${displayName} avatar`}
						onError={(event) => {
							if (event.currentTarget.src !== fallbackAvatar) {
								event.currentTarget.src = fallbackAvatar;
							}
						}}
					/>
				</div>
			</div>
			{isDeleteOpen && (
				<div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4'>
					<div className='w-full max-w-sm rounded-xl border border-white/10 bg-zinc-900 p-5 text-white shadow-xl'>
						<p className='text-lg font-semibold'>Delete transaction?</p>
						<p className='mt-2 text-sm text-zinc-300'>This action cannot be undone.</p>
						<div className='mt-5 flex items-center justify-end gap-3'>
							<button
								type='button'
								className='rounded-md border border-zinc-600 px-3 py-1.5 text-sm text-zinc-200 hover:bg-zinc-800'
								onClick={cancelDelete}
								disabled={loading}
							>
								Cancel
							</button>
							<button
								type='button'
								className='rounded-md bg-pink-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-pink-700'
								onClick={handleDelete}
								disabled={loading}
							>
								Delete
							</button>
						</div>
					</div>
				</div>
			)}
			{isEditOpen && (
				<div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4'>
					<div className='w-full max-w-sm rounded-xl border border-white/10 bg-zinc-900 p-5 text-white shadow-xl'>
						<p className='text-lg font-semibold'>Edit transaction?</p>
						<p className='mt-2 text-sm text-zinc-300'>Open this transaction for editing?</p>
						<div className='mt-5 flex items-center justify-end gap-3'>
							<button
								type='button'
								className='rounded-md border border-zinc-600 px-3 py-1.5 text-sm text-zinc-200 hover:bg-zinc-800'
								onClick={cancelEdit}
							>
								Cancel
							</button>
							<button
								type='button'
								className='rounded-md bg-pink-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-pink-700'
								onClick={confirmEdit}
							>
								Edit
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};
export default Card;
