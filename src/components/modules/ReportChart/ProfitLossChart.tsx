"use client"

import { TrendingUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart"

const chartConfig = {
    profitOrLoss: {
        label: "Profit / Loss",
        color: "var(--chart-2)",
    },
} satisfies ChartConfig

export function ProfitLossChart({
    data,
}: {
    data: { month: string; profitOrLoss: number }[]
}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Profit & Loss</CardTitle>
                <CardDescription>
                    Showing profit or loss for each month
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig}>
                    <AreaChart
                        accessibilityLayer
                        data={data}
                        margin={{
                            left: 12,
                            right: 12,
                        }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="line" />}
                        />
                        <Area
                            dataKey="profitOrLoss"
                            type="natural"
                            fill="var(--color-profitOrLoss)"
                            fillOpacity={0.4}
                            stroke="var(--color-profitOrLoss)"
                        />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
