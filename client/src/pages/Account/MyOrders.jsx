import OrderFilter from "components/Features/Orders/OrderFilter";
import OrderItem from "components/Features/Orders/OrderItem";
import AccountLayout from "components/Layouts/AccountLayout";
import Empty from "components/UI/Empty";
import useOrderFilter from "hooks/filters/useOrderFilter";
import useOrders from "hooks/repositories/useOrders";
import React from "react";

export default function MyOrders() {
  const { setOrderSearchParams, ...orderParams } = useOrderFilter();
  const { data, loading, loadMoreLoading, loadMore, isLastPage, refetch } =
    useOrders(orderParams);

  return (
    <AccountLayout>
      <div className="space-y-6">
        <h1 className="text-2xl">My Orders</h1>
        <div>
          <OrderFilter
            refetch={refetch}
            searchParams={orderParams}
            setSearchParams={setOrderSearchParams}
          />
        </div>
        {loading ? (
          <div className="text-center py-5">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : (
          <div className="space-y-4">
            {data?.map((order) => {
              return <OrderItem order={order} />;
            })}
          </div>
        )}
      </div>
      {data.length === 0 && <Empty title="No Orders data...." />}
      {loadMoreLoading ? (
        <div className="text-center py-5">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      ) : (
        data?.length > 0 && (
          <div className="text-center mt-5">
            <button
              onClick={loadMore}
              disabled={isLastPage}
              className="btn btn-primary"
            >
              Load More
            </button>
          </div>
        )
      )}
    </AccountLayout>
  );
}
