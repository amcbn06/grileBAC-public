#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("graf.in");
int n, m, a[101][101], d[101];

int main()
{
    int x, y, dmax = 0;
    fin >> n >> m;
    for (int i = 1; i <= m; i++)
    {
        fin >> x >> y;
        a[x][y] = a[y][x] = 1;
    }
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= n; j++) d[i] += a[i][j];
        if (d[i] > dmax) dmax = d[i];
    }
    for (int i = 1; i <= n; i++)
        if (d[i] == dmax) cout << i << " ";
    return 0;
}
