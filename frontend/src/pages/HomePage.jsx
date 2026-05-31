import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

import Cards from "../components/Cards";
import TransactionForm from "../components/TransactionForm";

import { MdLogout } from "react-icons/md";
import toast from "react-hot-toast";
import { useMutation, useQuery } from "@apollo/client/react";
import { LOGOUT } from "../graphql/mutations/user.mutation";
import { GET_TRANSACTION_STATISTICS } from "../graphql/queries/transaction.query";
import { GET_AUTHENTICATED_USER } from "../graphql/queries/user.query";
import { useMemo, useState } from "react";
import { createAvatarDataUri } from "../utils/avatar";

// const chartData = {
// 	labels: ["Saving", "Expense", "Investment"],
// 	datasets: [
// 		{
// 			label: "%",
// 			data: [13, 8, 3],
// 			backgroundColor: ["rgba(75, 192, 192)", "rgba(255, 99, 132)", "rgba(54, 162, 235)"],
// 			borderColor: ["rgba(75, 192, 192)", "rgba(255, 99, 132)", "rgba(54, 162, 235, 1)"],
// 			borderWidth: 1,
// 			borderRadius: 30,
// 			spacing: 10,
// 			cutout: 130,
// 		},
// 	],
// };

ChartJS.register(ArcElement, Tooltip, Legend);

const HomePage = () => {
	const { data } = useQuery(GET_TRANSACTION_STATISTICS);
	const { data: authUserData } = useQuery(GET_AUTHENTICATED_USER);

	const [logout, { loading, client }] = useMutation(LOGOUT, {
		refetchQueries: ["GetAuthenticatedUser"],
	});
	const [isLogoutOpen, setIsLogoutOpen] = useState(false);

	const chartData = useMemo(() => {
		const base = {
			labels: [],
			datasets: [
				{
					label: "€",
					data: [],
					backgroundColor: [],
					borderColor: [],
					borderWidth: 1,
					borderRadius: 30,
					spacing: 10,
					cutout: 130,
				},
			],
		};

		if (!data?.categoryStatistics) return base;

		const categories = data.categoryStatistics.map((stat) => stat.category);
		const totalAmounts = data.categoryStatistics.map((stat) => stat.totalAmount);

		const backgroundColors = [];
		const borderColors = [];

		categories.forEach((category) => {
			if (category === "saving") {
				backgroundColors.push("rgba(75, 192, 192)");
				borderColors.push("rgba(75, 192, 192)");
			} else if (category === "expense") {
				backgroundColors.push("rgba(255, 99, 132)");
				borderColors.push("rgba(255, 99, 132)");
			} else if (category === "investment") {
				backgroundColors.push("rgba(54, 162, 235)");
				borderColors.push("rgba(54, 162, 235)");
			}
		});

		return {
			labels: categories,
			datasets: [
				{
					...base.datasets[0],
					data: totalAmounts,
					backgroundColor: backgroundColors,
					borderColor: borderColors,
				},
			],
		};
	}, [data]);

	const confirmLogout = async () => {
		try {
			await logout();
			// Clear the Apollo Client cache FROM THE DOCS
			// https://www.apollographql.com/docs/react/caching/advanced-topics/#:~:text=Resetting%20the%20cache,any%20of%20your%20active%20queries
			client.resetStore();
			setIsLogoutOpen(false);
		} catch (error) {
			console.error("Error logging out:", error);
			toast.error(error.message);
		}
	};

	const cancelLogout = () => {
		setIsLogoutOpen(false);
	};

	const authUser = authUserData?.authUser;
	const displayName = authUser?.name || authUser?.username || "User";
	const fallbackAvatar = createAvatarDataUri(displayName);
	const avatarSrc = authUser?.profilePicture?.trim() ? authUser.profilePicture : fallbackAvatar;

	return (
		<>
			<div className='flex flex-col gap-6 items-center max-w-7xl mx-auto z-20 relative justify-center'>
				<div className='flex items-center'>
					<p className='md:text-4xl text-2xl lg:text-4xl font-bold text-center relative z-50 mb-4 mr-4 bg-gradient-to-r from-pink-600 via-indigo-500 to-pink-400 inline-block text-transparent bg-clip-text'>
						Spend wisely, track wisely
					</p>
					<div className='flex flex-col items-center'>
						<img
							src={avatarSrc}
							className='w-11 h-11 rounded-full border cursor-pointer'
							alt={`${displayName} avatar`}
							onError={(event) => {
								if (event.currentTarget.src !== fallbackAvatar) {
									event.currentTarget.src = fallbackAvatar;
								}
							}}
						/>
						<span className='mt-1 text-sm text-orange-400'>{displayName}</span>
					</div>
					{!loading && (
						<MdLogout
							className='mx-2 w-5 h-5 cursor-pointer'
							onClick={() => setIsLogoutOpen(true)}
						/>
					)}
					{/* loading spinner */}
					{loading && <div className='w-6 h-6 border-t-2 border-b-2 mx-2 rounded-full animate-spin'></div>}
				</div>
				<div className='flex flex-wrap w-full justify-center items-center gap-6'>
					{data?.categoryStatistics.length > 0 && (
						<div className='h-[330px] w-[330px] md:h-[360px] md:w-[360px]  '>
							<Doughnut data={chartData} />
						</div>
					)}

					<TransactionForm />
				</div>
				<Cards />
				{isLogoutOpen && (
					<div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4'>
						<div className='w-full max-w-sm rounded-xl border border-white/10 bg-zinc-900 p-5 text-white shadow-xl'>
							<p className='text-lg font-semibold'>Log out?</p>
							<p className='mt-2 text-sm text-zinc-300'>Do you really want to log out of your account?</p>
							<div className='mt-5 flex items-center justify-end gap-3'>
								<button
									type='button'
									className='rounded-md border border-zinc-600 px-3 py-1.5 text-sm text-zinc-200 hover:bg-zinc-800'
									onClick={cancelLogout}
									disabled={loading}
								>
									Cancel
								</button>
								<button
									type='button'
									className='rounded-md bg-pink-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-pink-700'
									onClick={confirmLogout}
									disabled={loading}
								>
									Log out
								</button>
							</div>
						</div>
					</div>
				)}
			</div>
		</>
	);
};
export default HomePage;
